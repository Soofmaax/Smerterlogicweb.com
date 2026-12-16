import { describe, expect, it } from "vitest";
import { caseKeys, casePath } from "@/config/blog-cases";
import { charlotteCasePath } from "@/config/blog-charlotte";
import { localBusinessGuide } from "@/config/blog-guides";
import { switchLocalePath } from "@/data/routes";

describe("Language switch on published paths", () => {
  it.each(caseKeys)("pairs the actual French and English slugs for %s", (key) => {
    const fr = casePath(key, "fr");
    const en = casePath(key, "en");
    expect(switchLocalePath(fr)).toBe(en);
    expect(switchLocalePath(en)).toBe(fr);
  });

  it.each([charlotteCasePath, localBusinessGuide.path, "/blog/archives"])(
    "opens the English blog from the French-only page %s",
    (path) => expect(switchLocalePath(path)).toBe("/en/blog"),
  );

  it("points the French-only Paris service page to the English Services page", () => {
    expect(switchLocalePath("/creation-site-internet/paris")).toBe("/en/services");
  });

  it("recognises /en as a full path segment only", () => {
    expect(switchLocalePath("/engagement-associatif")).toBe("/en/nonprofit-commitment");
    expect(switchLocalePath("/en/nonprofit-commitment")).toBe("/engagement-associatif");
    expect(switchLocalePath("/en")).toBe("/");
  });

  it("preserves the working association application paths", () => {
    expect(switchLocalePath("/candidature-association")).toBe("/en/association-application");
    expect(switchLocalePath("/en/association-application")).toBe("/candidature-association");
  });
});
