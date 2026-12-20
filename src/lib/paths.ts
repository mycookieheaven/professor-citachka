/**
 * The site is exported with `trailingSlash: true`, so a browser at the personal
 * collection pages reports `/prose/`, not `/prose`. Route comparisons must strip
 * that slash or every exact-match list misses and the study header leaks onto
 * pages that are not part of the Professor Citachka department.
 */
export function barePath(pathname: string | null | undefined): string {
  if (!pathname) return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}
