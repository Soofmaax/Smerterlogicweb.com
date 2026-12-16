export function siteLanguage(pathname: string) {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}
