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
