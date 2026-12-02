/**
 * Route-based opt-outs for global decorations.
 *
 * Two layers:
 *
 * 1. CURSOR_OR_LENIS — routes that use the default OS cursor and skip Lenis
 *    (for example a password form, where the smooth-scroll listener can get
 *    in the way of input). None today.
 *
 * 2. DECORATIVE_CHROME — the WebGL canvas + film-grain noise overlay.
 *    Skipped on /pricing — a text-dense back page where the constellation
 *    read as visual noise behind the tier cards.
 *
 * The scroll progress bar always mounts — it's a 3px strip at top:0
 * that never overlaps content.
 */
export const ROUTE_PREFIXES_WITHOUT_CURSOR_OR_LENIS: readonly string[] = [];
export const ROUTE_PREFIXES_WITHOUT_DECORATIVE_CHROME = ["/pricing"] as const;

export function pathHasGlobalChrome(pathname: string | null | undefined): boolean {
  if (!pathname) return true;
  return !ROUTE_PREFIXES_WITHOUT_CURSOR_OR_LENIS.some((prefix) =>
    pathname.startsWith(prefix)
  );
}

/** Returns true if the route should show the WebGL canvas + noise overlay. */
export function pathShowsDecorativeChrome(
  pathname: string | null | undefined
): boolean {
  if (!pathname) return true;
  return !ROUTE_PREFIXES_WITHOUT_DECORATIVE_CHROME.some((prefix) => pathname.startsWith(prefix));
}
