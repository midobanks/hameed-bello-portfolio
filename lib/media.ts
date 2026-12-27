export function coverArt(src?: string | null) {
  if (!src) return src;
  const prefix = "/images/covers/";
  if (!src.startsWith(prefix)) return src;
  return `${prefix}art/${src.slice(prefix.length)}`;
}
