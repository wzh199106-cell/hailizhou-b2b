import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const isVisible = (d) => d.visible !== false && String(d.visible).toLowerCase() !== "false";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  const byOrder = (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.data.title.localeCompare(b.data.title);

  eleventyConfig.addCollection("categoryList", (api) =>
    api.getFilteredByGlob("src/categories/*.md").filter((i) => isVisible(i.data)).sort(byOrder));

  eleventyConfig.addCollection("productList", (api) => {
    const cats = new Set(api.getFilteredByGlob("src/categories/*.md").filter((i) => isVisible(i.data)).map((i) => i.data.slug || i.fileSlug));
    return api.getFilteredByGlob("src/products/*.md")
      .filter((i) => isVisible(i.data) && cats.has(i.data.category)).sort(byOrder);
  });

  eleventyConfig.addFilter("inCategory", (list, slug) => list.filter((p) => p.data.category === slug));
  eleventyConfig.addFilter("slugOf", (item) => item.data.slug || item.fileSlug);
  eleventyConfig.addFilter("firstN", (list, n) => list.slice(0, n));
  eleventyConfig.addFilter("findBySlug", (list, slug) => list.find((i) => (i.data.slug || i.fileSlug) === slug));
  eleventyConfig.addFilter("absUrl", (u, site) => site.url.replace(/\/$/, "") + u.replace(/^\/hailizhou-b2b/, ""));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: "/hailizhou-b2b/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
