export default {
  layout: "category.njk",
  tags: ["category"],
  eleventyComputed: {
    permalink: (data) => {
      const hidden = data.visible === false || String(data.visible).toLowerCase() === "false";
      if (hidden) return false;
      return "/category/" + (data.slug || data.page.fileSlug) + "/";
    },
  },
};
