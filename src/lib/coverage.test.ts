import { describe, expect, it } from "vitest";
import { checklist, extras, planQuery, readPlan, summarize, toggleExtra, wifi } from "./coverage";

const read = (q: string) => readPlan(new URLSearchParams(q));
describe("livestream planner", () => {
  it("keeps corporate quotes unpriced and includes custom deliverables", () => {
    const p = read("service=corporate&format=AGM&access=Unlisted&add=sponsor&add=speakers");
    const result = summarize(p);
    expect(result.total).toBeNull();
    expect(result.summary).not.toContain("$");
    expect(result.summary).toContain("Unlisted stream");
    expect(checklist(p).join(" ")).toContain("sponsor logos");
    expect(checklist(p).join(" ")).toContain("votes");
    expect(read(planQuery(p))).toEqual(p);
  });
  it.each([
    ["weddings", "Bronze", 850],
    ["weddings", "Silver", 1250],
    ["weddings", "Gold", 1650],
    ["funerals", "Bronze", 600],
    ["funerals", "Silver", 900],
    ["funerals", "Gold", 1300],
  ])("matches the %s %s price", (service, tier, total) => {
    expect(summarize(read("service=" + service + "&tier=" + tier)).total).toBe(total);
  });
  it("recommends the lowest compatible package while preserving camera preference", () => {
    const p = read("service=funerals&add=burial");
    expect(summarize(p).note).toMatch(/Wi-Fi/);
    p.wifi = wifi[2];
    expect(summarize(p)).toMatchObject({ tier: "Silver", total: 1200 });
    expect(read(planQuery(p))).toEqual(p);
    p.wifi = wifi[1];
    expect(summarize(p).total).toBe(900);
  });
  it("never charges for both editions of the same film", () => {
    const p = read("service=weddings&tier=Gold&add=film&add=fullfilm&add=reception&add=reception");
    expect(summarize(p).total).toBe(3800);
    const swapped = toggleExtra(
      p,
      extras.weddings.find((x) => x.id === "film"),
    );
    expect(summarize(swapped).total).toBe(3500);
    expect(checklist(swapped).join(" ")).toContain("90 minutes");
  });
  it("ignores unknown, personal and cross-service query fields", () => {
    const p = read("service=weddings&email=secret&format=AGM&tier=secret&add=burial&add=sponsor&add=secret");
    expect(summarize(p).total).toBe(850);
    expect(planQuery(p)).not.toMatch(/secret|email|AGM|burial|sponsor/);
  });
});

describe("film add-ons", () => {
  it("keeps both trailer formats in one quote and excludes draft content", () => {
    const p = read(
      "service=corporate&add=trailer&add=trailer&add=remembrance&add=tickets&story=private&title=name",
    );
    expect(p.items).toEqual(["trailer", "tickets"]);
    expect(p.access).toBe("Private");
    expect(summarize(p).summary).toContain("Event Story Trailer · By quote");
    expect(summarize(p).estimate).toBe("Custom quote");
    expect(checklist(p).join(" ")).toContain("test the opener");
    expect(planQuery(p)).not.toMatch(/private|name|story|title|remembrance/);
    expect(read(planQuery(p))).toEqual(p);
  });
  it("separates a life story quote from priced service footage", () => {
    const p = read("service=funerals&tier=Gold&add=tribute&add=remembrance&add=trailer");
    expect(summarize(p)).toMatchObject({ total: 1700, estimate: "$1,700 CAD + quote" });
    expect(summarize(p).summary).toContain("Subtotal excludes add-ons priced by quote");
    expect(summarize(p).summary).toContain("Family Remembrance Film · By quote");
    expect(checklist(p).join(" ")).toContain("who may receive a copy");
    expect(read(planQuery(p))).toEqual(p);
    const simpler = toggleExtra(
      p,
      extras.funerals.find((item) => item.id === "remembrance"),
    );
    expect(simpler.items).toEqual(["tribute"]);
    expect(summarize(simpler).estimate).toBe("$1,700 CAD");
    expect(checklist(simpler).join(" ")).not.toContain("who may receive a copy");
  });
  it("keeps the original wedding price and ignores other film types", () => {
    const p = read("service=weddings&add=story&add=trailer&add=remembrance");
    expect(p.items).toEqual(["story"]);
    expect(summarize(p).total).toBe(1400);
    expect(summarize(p).quoted).toEqual([]);
  });
  it("charges once for the couple’s story and preserves package choices when shared", () => {
    const p = read(
      "service=weddings&tier=Silver&add=story&add=reception&add=story&title=Private&detail=Private",
    );
    const quoted = summarize(p);
    expect(quoted.total).toBe(2550);
    expect(quoted.summary.match(/Dream Story/g)).toHaveLength(1);
    expect(checklist(p).join(" ")).toContain("before the ceremony");
    expect(planQuery(p)).not.toContain("Private");
    expect(read(planQuery(p))).toEqual(p);
  });
  it.each([
    "service=weddings&add=story",
    "service=funerals&add=remembrance",
    "service=corporate&add=trailer",
  ])("includes AI approval only for a selected film in %s", (query) => {
    expect(checklist(read(query)).join(" ")).toContain("AI video generation");
    expect(checklist(read(query.split("&")[0])).join(" ")).not.toContain("AI video generation");
  });
});
