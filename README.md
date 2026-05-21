# Motion Kling Landing

A cinematic Vite/React landing page using the `kling-motion-web-p` workflow:

- normalized source still at `public/assets/kling/source-still.png`
- optional Kling V3 Standard hero loop at `public/assets/kling/hero-loop.mp4`
- pinned stop-scroll section with reduced-motion fallback
- runtime-only `FAL_KEY` handling

## Commands

```sh
npm install
npm run asset:still
npm run asset:kling
npm run dev
```

`npm run asset:kling` requires `FAL_KEY` in the command environment. Do not commit API keys.
