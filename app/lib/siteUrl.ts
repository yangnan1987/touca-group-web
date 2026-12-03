export const SITE_ORIGIN = "https://toucagroup.com";

/** 正式路径：子页面带尾斜杠；根路径和带扩展名的文件保持原样。 */
export function canonicalPath(path: string): string {
  const pathname = path.split(/[?#]/)[0];
  if (pathname === "/" || /\.[a-z0-9]+$/i.test(pathname)) return path;
  return path.endsWith("/") ? path : `${path}/`;
}

/** 与页面 canonical 一致的绝对地址。根路径写作带斜杠的 origin。 */
export function absoluteUrl(path: string): string {
  const canonical = canonicalPath(path);
  if (canonical === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${canonical}`;
}
