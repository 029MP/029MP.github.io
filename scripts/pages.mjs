import fs from "node:fs/promises";
import { createServer } from "vite";
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
const template = await fs.readFile("dist/index.html", "utf8");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
try {
  const { profile, projects, casePath } = await vite.ssrLoadModule(
    "/src/data/content.ts",
  );
  const { render } = await vite.ssrLoadModule("/src/render.tsx");
  const assets = await fs.readdir("dist/assets");
  const urls = [];
  for (const lang of ["fa", "en"])
    for (const project of [null, ...projects]) {
      const path = project ? casePath(lang, project.slug) : "/" + lang + "/",
        url = profile.site + path;
      const title =
        (project?.name[lang] ?? profile.name[lang]) +
        " | " +
        (project ? "MmDoo" : profile.role[lang] + " · MmDoo");
      const description = project?.summary[lang] ?? profile.bio[lang];
      const loc = (l) =>
        profile.site + (project ? casePath(l, project.slug) : "/" + l + "/");
      const font = assets.find(
        (f) =>
          f.startsWith(
            lang === "fa" ? "vazirmatn-arabic" : "space-grotesk-latin-wght",
          ) && f.endsWith(".woff2"),
      );
      const meta = [
        '<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/' +
          font +
          '">',
        '<meta name="description" content="' + esc(description) + '">',
        '<link rel="canonical" href="' + url + '">',
        ...["en", "fa", "x-default"].map(
          (l) =>
            '<link rel="alternate" hreflang="' +
            l +
            '" href="' +
            loc(l === "x-default" ? "fa" : l) +
            '">',
        ),
        ...Object.entries({
          "og:title": title,
          "og:description": description,
          "og:type": project ? "article" : "website",
          "og:locale": lang === "fa" ? "fa_IR" : "en_US",
          "og:url": url,
          "og:image": profile.site + "/art/social.png",
          "og:image:alt": "MmDoo · Backend Developer & Deployment Engineer",
        }).map(
          ([key, v]) =>
            '<meta property="' + key + '" content="' + esc(v) + '">',
        ),
        '<meta name="twitter:card" content="summary_large_image">',
        '<script type="application/ld+json">' +
          JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": profile.site + "/#person",
                name: profile.name.en,
                alternateName: [profile.brand, profile.handle, profile.alias],
                jobTitle: profile.role.en,
                sameAs: [profile.github],
                url: profile.site,
              },
              {
                "@type": "WebSite",
                url: profile.site,
                name: "MmDoo",
                inLanguage: ["fa", "en"],
                author: { "@id": profile.site + "/#person" },
              },
            ],
          }) +
          "</script>",
      ].join("\n");
      const html = template
        .replace(
          'lang="fa" dir="rtl"',
          'lang="' + lang + '" dir="' + (lang === "fa" ? "rtl" : "ltr") + '"',
        )
        .replace(/<title>.*?<\/title>/, "<title>" + esc(title) + "</title>")
        .replace("<!--metadata-->", meta)
        .replace(
          '<div id="root"></div>',
          () => '<div id="root">' + render(lang, project?.slug) + "</div>",
        );
      await fs.mkdir("dist" + path, { recursive: true });
      await fs.writeFile("dist" + path + "index.html", html);
      if (!project && lang === "fa")
        await fs.writeFile("dist/index.html", html);
      urls.push(url);
    }
  await fs.writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map((u) => "<url><loc>" + u + "</loc></url>").join("") +
      "</urlset>",
  );
  await fs.writeFile(
    "dist/404.html",
    '<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>404 · MmDoo</title><main><h1>صفحه پیدا نشد</h1><a href="/fa/">بازگشت به خانه</a> · <a href="/en/" lang="en">English home</a></main></html>',
  );
} finally {
  await vite.close();
}
