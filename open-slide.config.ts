import type { OpenSlideConfig } from '@open-slide/core';

const openSlideConfig: OpenSlideConfig = {
  // GitHub Pages serves the site under /coco-slides/; local dev stays at /.
  // Build for Pages with: OPEN_SLIDE_BASE=/coco-slides/ npm run build
  base: process.env.OPEN_SLIDE_BASE ?? '/',
};

export default openSlideConfig;
