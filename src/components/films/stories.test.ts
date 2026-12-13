import { describe, expect, it } from "vitest";
import { stories, storyBrief } from "./stories";

describe("film production briefs", () => {
  it("uses the couple’s own three beats in order without the example or any photos", () => {
    const brief = storyBrief("weddings", "story", {
      title: "M & B",
      detail: "The bookshop",
      story: "Graduation",
      closing: "Here together",
    });
    expect(brief).toMatch(/M & B[\s\S]*The bookshop[\s\S]*Graduation[\s\S]*Here together/);
    expect(brief).not.toMatch(/Maya|Eli|data:image|umbrella/i);
  });
  it("distinguishes the social edit from the live welcome", () => {
    const sample = stories.corporate.sample;
    const ad = storyBrief("corporate", "ad", sample);
    const opener = storyBrief("corporate", "opener", { ...sample, closing: sample.welcome });
    expect(ad).toContain("9∶16");
    expect(ad).toContain(sample.closing);
    expect(opener).toContain("16∶9");
    expect(opener).toContain(sample.welcome);
    expect(opener).not.toContain(sample.closing);
  });
  it("reserves family voices and likenesses for original material", () => {
    const brief = storyBrief("funerals", "keepsake", stories.funerals.sample);
    expect(brief).toContain("Leave faces and voices as originally recorded");
  });
});
