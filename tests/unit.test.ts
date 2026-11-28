import { describe, it, expect } from "vitest";
import { reply, complete, commands } from "../src/data/commands";
import { projects, casePath } from "../src/data/content";
import { labs } from "../src/data/lab";
describe("local shell", () => {
  for (const l of ["en", "fa"] as const) {
    it("handles every " + l + " command", () => {
      for (const c of commands) expect(typeof reply(c, l, [])).toBe("string");
      expect(reply("whoami", l, [])).toContain("029MP");
      expect(reply("resume", l, [])).not.toMatch(/https?:/);
      expect(reply("history", l, ["pwd"])).toContain("1  pwd");
    });
  }
  it("treats user input as plain text", () => {
    expect(reply("echo <script>alert(1)</script>", "en", [])).toBe(
      "<script>alert(1)</script>",
    );
    expect(reply("unknown", "en", [])).toContain("Unknown");
  });
  it("completes prefixes", () => {
    expect(complete("neof")).toEqual(["neofetch"]);
    expect(complete("zzz")).toEqual([]);
  });
});
it("has eight unique case routes", () => {
  expect(
    new Set(
      projects.flatMap((p) =>
        (["en", "fa"] as const).map((l) => casePath(l, p.slug)),
      ),
    ).size,
  ).toBe(8);
});
it("connects all lab stages", () => {
  for (const d of labs) {
    expect(new Set(d.edges.flat()).size).toBe(d.nodes.length);
    expect(d.pos.length).toBe(d.nodes.length);
  }
});
