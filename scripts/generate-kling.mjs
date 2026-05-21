import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fal } from "@fal-ai/client";

if (!process.env.FAL_KEY) {
  throw new Error(
    [
      "FAL_KEY is required for Kling generation.",
      "Get one at https://fal.ai/dashboard/keys, then run:",
      "  export FAL_KEY=fal-...",
      "  npm run asset:kling",
    ].join("\n"),
  );
}

fal.config({ credentials: process.env.FAL_KEY });

const root = process.cwd();
const outDir = path.join(root, "public", "assets", "kling");
const sourcePath = path.join(outDir, "source-still.png");
const videoPath = path.join(outDir, "hero-loop.mp4");

await mkdir(outDir, { recursive: true });

const bytes = await readFile(sourcePath);
const startImageUrl = await fal.storage.upload(new Blob([bytes], { type: "image/png" }));

const result = await fal.subscribe("fal-ai/kling-video/v3/standard/image-to-video", {
  input: {
    start_image_url: startImageUrl,
    duration: "5",
    generate_audio: false,
    cfg_scale: 0.45,
    negative_prompt: "text, logo, watermark, interface labels, blur, distortion, low quality, flicker",
    prompt:
      "Cinematic macro product animation of translucent lime glass ribbons and graphite interface slabs in a dark premium landing page environment. Slow stable camera dolly inward, subtle orbital rotation, soft caustic highlights, volumetric green reflections, smooth five second hero loop, no text, no logo, no watermark.",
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
