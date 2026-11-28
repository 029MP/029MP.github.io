// Only public account endpoints are requested. A partial refresh never replaces a valid snapshot.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, renameSync } from "node:fs";
const target = "public/data/github.json";
function read(path) {
  const options = [
    "--fail",
    "--silent",
    "--show-error",
    "--location",
    "--max-time",
    "30",
    "--retry",
    "1",
    "-H",
    "Accept: application/vnd.github+json",
  ];
  // Read credentials through stdin, keeping them out of source and command arguments.
  const config = process.env.GITHUB_TOKEN
    ? 'header = "Authorization: Bearer ' + process.env.GITHUB_TOKEN + '"\n'
    : "";
  return JSON.parse(
    execFileSync(
      "curl",
      [...options, "--config", "-", "https://api.github.com" + path],
      { input: config, encoding: "utf8", maxBuffer: 8000000 },
    ),
  );
}
try {
  const user = read("/users/029MP");
  const repos = [];
  for (let page = 1; ; page++) {
    const rows = read(
      "/users/029MP/repos?type=owner&per_page=100&page=" + page,
    );
    repos.push(
      ...rows.filter(
        (r) => !r.private && r.owner.login.toLowerCase() === "029mp",
      ),
    );
    if (rows.length < 100) break;
  }
  const languages = {};
  for (const r of repos.filter((r) => !r.fork)) {
    for (const [name, bytes] of Object.entries(
      read("/repos/" + r.full_name + "/languages"),
    ))
      languages[name] = (languages[name] || 0) + bytes;
  }
  const events = read("/users/029MP/events/public?per_page=30")
    .filter(
      (e) =>
        e.public &&
        e.repo.name.startsWith("029MP/") &&
        repos.some((r) => r.full_name === e.repo.name),
    )
    .slice(0, 5);
  const data = {
    updated: new Date().toISOString(),
    avatar: user.avatar_url,
    followers: user.followers,
    repos: repos.length,
    stars: repos.reduce((n, r) => n + r.stargazers_count, 0),
    languages: Object.entries(languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, bytes]) => ({ name, bytes })),
    featured: repos
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          b.pushed_at.localeCompare(a.pushed_at),
      )
      .slice(0, 4)
      .map((r) => ({ name: r.name, url: r.html_url })),
    activity: events.map((e) => ({
      type: e.type,
      repo: e.repo.name,
      date: e.created_at,
      url: "https://github.com/" + e.repo.name,
    })),
  };
  writeFileSync(target + ".tmp", JSON.stringify(data, null, 2) + "\n");
  renameSync(target + ".tmp", target);
} catch (e) {
  console.error(
    "GitHub snapshot unavailable. The previous snapshot is retained.",
  );
  try {
    const old = JSON.parse(readFileSync(target));
    if (!old.updated) process.exitCode = 1;
  } catch {
    process.exitCode = 1;
  }
}
