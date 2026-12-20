import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const host =
    env.SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL &&
      "https://" + env.VERCEL_PROJECT_PRODUCTION_URL) ||
    env.CF_PAGES_URL;
  const origin = host && new URL(host).origin;
  return {
    plugins: [
      vue(),
      tailwind(),
      {
        name: "deployment-metadata",
        generateBundle() {
          if (origin)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                origin +
                "/</loc></url></urlset>",
            });
        },
        transformIndexHtml(html) {
          return origin
            ? html
                .replace(
                  'content="/art/studio.webp"',
                  'content="' + origin + '/art/studio.webp"',
                )
                .replace(
                  "</head>",
                  '<link rel="canonical" href="' + origin + '/"></head>',
                )
            : html;
        },
      },
    ],
  };
});
