import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fal } from "@fal-ai/client";

if (!process.env.FAL_KEY) {
  throw new Error(
    [
      "FAL_KEY is required for Kling generation.",
      "Get one at https://fal.ai/dashboard/keys, then run:",
      "  export FAL_KEY=fal-...",
      "  npm run asset:perfume-motion",
    ].join("\n"),
  );
}

fal.config({ credentials: process.env.FAL_KEY });

const root = process.cwd();
const assetDir = path.join(root, "public", "assets", "perfume");
const startPath = path.join(assetDir, "start-1280x720.png");
const endPath = path.join(assetDir, "end-1280x720.png");
const videoPath = path.join(assetDir, "perfume-motion.mp4");

await mkdir(assetDir, { recursive: true });

async function uploadPng(filePath) {
  const bytes = await readFile(filePath);
  return fal.storage.upload(new Blob([bytes], { type: "image/png" }));
}

const [startImageUrl, endImageUrl] = await Promise.all([uploadPng(startPath), uploadPng(endPath)]);

const result = await fal.subscribe("fal-ai/kling-video/v3/standard/image-to-video", {
  input: {
    start_image_url: startImageUrl,
    end_image_url: endImageUrl,
    duration: "5",
    generate_audio: false,
    cfg_scale: 0.35,
    negative_prompt:
      "hands, fingers, paper, notebook, blanket, extra bottles, extra labels, invented text, watermark, white bottle, pale bottle, color shift, logo distortion, warped cap, melting glass, cropped product, low quality, flicker",
    prompt:
      "Luxury perfume product film. Start from a front-facing FBK FragrancesByKaz bottle hero shot and finish on the matching close front hero end frame. Keep the smoky dark amber glass bottle centered and stable, preserve the brown diamond-textured cap, polished gold collar, gold FBK mark, and gold label. Motion should be a slow premium dolly-in with subtle parallax, gentle highlight shimmer across glass and metal, stable product silhouette, dark olive-black studio lighting, no rotation beyond a tiny camera drift, no color change, no hands, no added text.",
  },
  logs: true,
  onQueueUpdate: (status) => {
    if (status.status) console.log(`fal status: ${status.status}`);
  },
});

const url = result?.data?.video?.url;
if (!url) {
  throw new Error(`Kling did not return a video URL. Raw result: ${JSON.stringify(result?.data ?? result)}`);
}

const response = await fetch(url);
if (!response.ok) {
  throw new Error(`Failed to download Kling video: ${response.status} ${response.statusText}`);
}

await writeFile(videoPath, Buffer.from(await response.arrayBuffer()));
console.log(`Created ${path.relative(root, videoPath)}`);
