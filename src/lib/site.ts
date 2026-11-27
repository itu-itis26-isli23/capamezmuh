// Public site origin used for canonical links, Open Graph, structured data and
// the sitemap. Change it here (and in public/robots.txt + public/llms.txt) if
// the domain ever changes.
export const SITE_URL = "https://capamezunmuhendisler.com.tr";

export const siteUrl = (path = "/") => new URL(path, SITE_URL).href;
