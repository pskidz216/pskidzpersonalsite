import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { projects } from "@/lib/data";

const root = process.cwd();
const source = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file: string) => fs.existsSync(path.join(root, file));

// Paul took the private client pages off the site on 2 Dec 2026 (Bond No. 9, Pristine, Curate,
// the Mother's Day card) and kept the Builds rows that show the work.
describe("the removed private pages", () => {
  it("keeps the Builds rows and their preview images", () => {
    const names = projects.map((p) => p.name);
    expect(names).toContain("AI Wireframe Prototype");
    expect(names).toContain("Pristine Coastal Co.");
    expect(exists("public/projects/wireframe-prototype.png")).toBe(true);
    expect(exists("public/projects/pristine-coastal.png")).toBe(true);
  });

  it("deletes the private pages, their gates and their files", () => {
    for (const file of [
      "src/app/bond-no-9",
      "src/app/curate",
      "src/app/pristine-login",
      "src/proxy.ts",
      "public/bond-no-9",
      "public/pristine",
      "public/MothersDay",
    ]) {
      expect(exists(file), file).toBe(false);
    }
  });

  it("no Builds row links to a removed page", () => {
    const links = projects.map((p) => ("href" in p ? String(p.href) : "")).join(" ");
    expect(links).not.toMatch(/bond-no-9|\/pristine|\/curate|MothersDay/i);
  });

  it("leaves no route, rewrite or robots rule pointing at them", () => {
    const shared = ["next.config.ts", "src/app/robots.ts", "src/lib/routeChrome.ts", "src/components/ui/NoiseOverlay.tsx"]
      .map(source)
      .join("\n");
    expect(shared).not.toMatch(/bond-no-9|pristine|curate|MothersDay/i);
  });
});
