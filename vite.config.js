import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function preloadHeroImage() {
  return {
    name: 'preload-hero-image',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const files = Object.keys(ctx.bundle);
        const h480 = files.find((f) => /scene-plaza-hologram-480-.*\.avif$/.test(f));
        const h960 = files.find((f) => /scene-plaza-hologram-960-.*\.avif$/.test(f));
        const h1600 = files.find((f) => /scene-plaza-hologram-1600-.*\.avif$/.test(f));
        if (!h480 || !h960 || !h1600) return html;
        const preloadTag = `<link rel="preload" as="image" type="image/avif" href="/${h960}" imagesrcset="/${h480} 480w, /${h960} 960w, /${h1600} 1600w" imagesizes="100vw" fetchpriority="high" />`;
        return html.replace(
          /<meta name="viewport"[^>]*>/i,
          (match) => `${match}\n    ${preloadTag}`
        );
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroImage()],
});
