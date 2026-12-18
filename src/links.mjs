/**
 * @param {string} href
 * @param {URL | undefined} site
 */
export function getExternalLinkAttributes(href, site) {
  const url = URL.parse(href, site);
  if (!url) return {};

  const isWebLink = url.protocol === "https:" || url.protocol === "http:";
  const isSameOrigin = url.origin === site?.origin;
  if (!isWebLink || isSameOrigin) return {};

  return { target: "_blank", rel: "noopener", "aria-describedby": "new-tab-description" };
}
