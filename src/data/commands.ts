import { profile, skills, projects, nodes, type Lang } from "./content";
import { labs } from "./lab";
export const commands = [
  "help",
  "whoami",
  "about",
  "skills",
  "projects",
  "stack",
  "infra",
  "github",
  "contact",
  "resume",
  "clear",
  "neofetch",
  "ls",
  "pwd",
  "history",
  "echo",
];
export function complete(input: string) {
  return commands.filter(
    (c) => input.length > 0 && c.startsWith(input.toLowerCase()),
  );
}
export function reply(input: string, lang: Lang, history: string[]) {
  const [cmd, ...args] = input.trim().split(/\s+/),
    fa = lang === "fa";
  switch (cmd.toLowerCase()) {
    case "help":
      return (
        (fa ? "دستورهای در دسترس" : "Available commands") +
        "\n" +
        commands.join("  ")
      );
    case "whoami":
      return profile.name[lang] + " / MmDoo / 029MP / immdoo";
    case "about":
      return profile.about[lang];
    case "skills":
      return skills.map(([k, s]) => k[lang] + " — " + s).join("\n");
    case "projects":
      return projects.map((p) => p.name[lang]).join("\n");
    case "stack":
      return nodes.map((n) => n[0]).join(" · ");
    case "infra":
      return labs.map((l) => l.name[lang]).join(" · ");
    case "github":
      return profile.github;
    case "contact":
      return [
        profile.location[lang],
        profile.github,
        ...profile.social.map((link) => link.url),
      ].join("\n");
    case "resume":
      return (
        profile.resume ??
        (fa
          ? "رزومهٔ دانلودی منتشر نشده است."
          : "A downloadable résumé has not been published.")
      );
    case "pwd":
      return "/home/visitor/mmdoo";
    case "ls":
      return "about/   expertise/   projects/   lab/   github/   contact/";
    case "history":
      return history.map((line, i) => i + 1 + "  " + line).join("\n");
    case "echo":
      return args.join(" ");
    case "clear":
      return "";
    case "ping":
      return fa ? "پاسخ از ممدو 👋" : "Reply from MmDoo 👋";
    case "neofetch":
      return [
        "/\\  /\\    /\\  /\\",
        "/  \\/  \\  /  \\/  \\",
        "MmDoo @ 029MP",
        profile.role[lang],
        "yutadev · " + profile.location[lang],
      ].join("\n");
    default:
      return fa
        ? "دستور ناشناخته. راهنما را با help ببین."
        : "Unknown command. Type help for the command list.";
  }
}
