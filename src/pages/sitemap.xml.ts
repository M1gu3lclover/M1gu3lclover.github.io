import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { siteConfig } from "../data/site";

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? siteConfig.siteUrl).replace(/\/$/, "");
  const projects = await getCollection("projects");

  const paths = [
    "/",
    "/projects",
    "/about",
    "/cv",
    ...projects.map((project) => `/projects/${project.id}`),
  ];

  const urls = paths
    .map(
      (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
  </url>`
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
