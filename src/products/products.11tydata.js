import fs from "node:fs";
import matter from "gray-matter";

function categoryVisible(slug) {
  try {
    const file = "src/categories/" + slug + ".md";
    if (!fs.existsSync(file)) return true;
    const d = matter(fs.readFileSync(file, "utf8")).data;
    return d.visible !== false && String(d.visible).toLowerCase() !== "false";
  } catch (e) { return true; }
}

export default {
  layout: "product.njk",
  tags: ["product"],
  eleventyComputed: {
    permalink: (data) => {
      const hidden = data.visible === false || String(data.visible).toLowerCase() === "false" || !categoryVisible(data.category);
      if (hidden) return false;
      return "/products/" + (data.slug || data.page.fileSlug) + "/";
    },
  },
};
