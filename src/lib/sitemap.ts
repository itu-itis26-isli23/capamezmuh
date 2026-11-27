import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL } from "./site.ts";

export interface SitemapRouteData {
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
}

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    sitemap?: SitemapRouteData;
  }
}

export interface SitemapItem {
  path: string;
  changefreq?: string;
  priority?: number;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "../..");
const routesDir = path.resolve(__dirname, "../routes");

/**
 * Parses route files in src/routes to extract sitemap metadata from staticData.
 */
export function getRouterSitemapEntries(): SitemapItem[] {
  if (!fs.existsSync(routesDir)) {
    return [];
  }

  const files = fs.readdirSync(routesDir);
  const items: SitemapItem[] = [];

  for (const file of files) {
    if (!file.endsWith(".tsx") || file.startsWith("__") || file.startsWith(".")) {
      continue;
    }

    const filePath = path.join(routesDir, file);
    const content = fs.readFileSync(filePath, "utf-8");

    // Match createFileRoute("...") or createFileRoute('...')
    const routeMatch = content.match(/createFileRoute\(\s*["']([^"']+)["']\s*\)/);
    if (!routeMatch) {
      continue;
    }

    const routePath = routeMatch[1];
    if (!routePath) {
      continue;
    }

    // Check if staticData contains sitemap configuration
    // Handles staticData: { sitemap: { ... } }
    const sitemapBlockMatch = content.match(
      /staticData\s*:\s*\{[\s\S]*?sitemap\s*:\s*\{([\s\S]*?)\}/,
    );

    if (!sitemapBlockMatch || !sitemapBlockMatch[1]) {
      continue;
    }

    const sitemapBlock = sitemapBlockMatch[1];
    const changefreqMatch = sitemapBlock.match(/changefreq\s*:\s*["']([^"']+)["']/);
    const priorityMatch = sitemapBlock.match(/priority\s*:\s*([0-9.]+)/);

    const changefreq = changefreqMatch?.[1] ?? "monthly";
    const priority = priorityMatch?.[1] ? parseFloat(priorityMatch[1]) : 0.7;

    items.push({
      path: routePath,
      changefreq,
      priority,
    });
  }

  // Sort: homepage first, then descending by priority
  items.sort((a, b) => {
    if (a.path === "/") return -1;
    if (b.path === "/") return 1;
    return (b.priority ?? 0) - (a.priority ?? 0);
  });

  return items;
}

/**
 * Builds standard XML sitemap string from entries.
 */
export function buildSitemapXml(items: SitemapItem[]): string {
  const urlEntries = items
    .map((item) => {
      const url = item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`;
      return `  <url>
    <loc>${url}</loc>${item.changefreq ? `\n    <changefreq>${item.changefreq}</changefreq>` : ""}${item.priority !== undefined ? `\n    <priority>${item.priority.toFixed(1)}</priority>` : ""}
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
}

/**
 * Generates and writes sitemap.xml to public and dist directories.
 */
export function generateSitemap(): void {
  const entries = getRouterSitemapEntries();
  const xml = buildSitemapXml(entries);

  const publicDir = path.resolve(projectRoot, "public");
  const distDir = path.resolve(projectRoot, "dist");

  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, "sitemap.xml"), xml, "utf-8");
  }

  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, "sitemap.xml"), xml, "utf-8");
  }

  console.log(`[sitemap] Generated sitemap with ${entries.length} router-derived routes.`);
}

// Execute if run directly via node
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isMain) {
  generateSitemap();
}
