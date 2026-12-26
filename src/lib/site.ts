export const SITE_ORIGIN = 'https://nay4n.dev';

export function siteUrl(path: string) {
  return new URL(path, SITE_ORIGIN).href;
}
