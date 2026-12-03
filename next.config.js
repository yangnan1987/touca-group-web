/**
 * GitHub Actions 的 actions/configure-pages@v5 只解析 .js / .mjs / .cjs。
 * 仓库里若只有 next.config.ts，该 action 会另写一份空白 next.config.js，
 * 而 Next 优先加载 .js，写在 .ts 里的 trailingSlash 不会进入 Pages 构建。
 * 配置放在本文件，action 才会在同一对象上注入 basePath，并保留 trailingSlash。
 *
 * trailingSlash：静态导出为「目录/index.html」。GitHub Pages 只会把
 * 无斜杠地址 301 到有斜杠的目录；仅有 page.html 时，有斜杠地址是 404，
 * 且主机无法把有斜杠地址 301 回无斜杠地址。正式 URL 因此用有斜杠形式，
 * 已发出的无斜杠链接（含二维码）仍由 301 打开。
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
