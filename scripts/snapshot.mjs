// GitHub Pages can serve these generated files directly from the default branch.
import { cp, readFile, readdir, rm, mkdir, writeFile } from "node:fs/promises";
const manifest = "scripts/pages-snapshot.json";
const entries = await readdir("dist", { recursive: true, withFileTypes: true });
const files = entries
  .filter((e) => e.isFile())
  .map(
    (e) =>
      e.parentPath.replaceAll("\\", "/").replace(/^dist\/?/, "") + "/" + e.name,
  )
  .map((s) => s.replace(/^\//, ""))
  .sort();
const permitted =
  /^(?:(assets|art|data|fonts|en|fa)\/[\w./-]+|index\.html|404\.html|favicon\.svg|sitemap\.xml|robots\.txt)$/;
const previous = await readFile(manifest, "utf8")
  .then(JSON.parse)
  .catch((e) => {
    if (e.code === "ENOENT") return [];
    throw e;
  });
for (const path of [...files, ...previous])
  if (!permitted.test(path) || path.split("/").includes(".."))
    throw Error("Unexpected snapshot path " + path);
for (const path of previous)
  if (!files.includes(path)) await rm(path, { force: true });
for (const path of files) {
  const folder = path.split("/").slice(0, -1).join("/");
  if (folder) await mkdir(folder, { recursive: true });
  await cp("dist/" + path, path);
}
await writeFile(manifest, JSON.stringify(files, null, 2) + "\n");
await writeFile(".nojekyll", "");
