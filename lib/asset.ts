/** Prefix a root-absolute public path with the deploy basePath (GitHub Pages). */
export function asset(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || process.env.BASE_PATH || "").replace(/\/$/, "");
  return `${base}${path}`;
}
