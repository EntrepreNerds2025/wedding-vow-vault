import { describe, it, expect } from "vitest";
import { checklist, planQuery, readPlan, summarize } from "./coverage";
import { dollars, example, model, offerCopy, planWithSales } from "./revenue";

describe("event sales scenarios", () => {
  it("distinguishes replay-only purchases from live tickets and sponsorships", () => {
    expect(model(example)).toMatchObject({
      gross: 465000,
      fees: 0,
      net: 465000,
      values: { live: 300000, replay: 90000, sponsor: 75000 },
    });
    const bundled = { ...example, replay: { ...example.replay, on: false } };
    expect(model(bundled).gross).toBe(375000);
    expect(
      model({ ...bundled, live: { ...example.live, on: false }, sponsor: { ...example.sponsor, on: false } })
        .gross,
    ).toBe(0);
  });
  it("applies percentage fees to passes only and retains cents", () => {
    const result = model({ ...example, fee: 3.1, costs: 5200 });
    expect(result.fees).toBe(12090);
    expect(dollars(result.net)).toBe("-$670.90");
    expect(result.needed).toBe(28);
    expect(
      model({
        ...example,
        live: { on: true, quantity: 3, price: 0.01 },
        replay: { ...example.replay, on: false },
        fee: 50,
      }).fees,
    ).toBe(2);
  });
  it("finds the first whole ticket count to reach break-even after fee rounding", () => {
    for (const fee of [0, 1, 2.95, 4.17, 50, 95.7, 99.99]) {
      for (const price of [0.01, 0.03, 1, 1.25, 19.95, 49.99, 999.99]) {
        const p = { ...example, costs: 5600.14, fee, live: { on: true, quantity: 1, price } };
        const { needed } = model(p);
        expect(needed).toBeGreaterThan(0);
        const withSales = (n: number) => model({ ...p, live: { ...p.live, quantity: p.live.quantity + n } });
        expect(withSales(needed).net).toBeGreaterThanOrEqual(0);
        expect(withSales(needed - 1).net).toBeLessThan(0);
      }
    }
  });
  it("never suggests paid ticket sales for free passes or a 100% fee", () => {
    const p = { ...example, costs: 6500 };
    expect(model({ ...p, fee: 100 }).needed).toBeNull();
    expect(model({ ...p, live: { ...p.live, on: false } }).needed).toBeNull();
    expect(model({ ...p, live: { ...p.live, price: 0 } }).needed).toBeNull();
  });
  it("carries only selected services to a private plan and preserves existing brief details", () => {
    const plan = readPlan(
      new URLSearchParams("service=corporate&format=AGM&duration=Half+day&access=Public&add=clips"),
    );
    const sales = { ...example, fee: 4.2, costs: 1781.65 };
    const q = planQuery(planWithSales(plan, sales));
    expect(q).not.toMatch(/1781|4\.2|750|120|gross|price|fee/);
    const restored = readPlan(new URLSearchParams(q));
    expect(restored).toMatchObject({
      format: "AGM",
      duration: "Half day",
      access: "Private",
      items: ["clips", "tickets", "replay", "sponsor"],
    });
    expect(checklist(restored).join(" ")).toContain("speaker and music rights");
    expect(summarize(restored).summary).not.toContain("$");
    const replayOnly = planWithSales(plan, {
      ...example,
      live: { ...example.live, on: false },
      sponsor: { ...example.sponsor, on: false },
    });
    expect(replayOnly).toMatchObject({ access: "Public", items: ["clips", "replay"] });
  });
  it("builds organizer copy without financial projections or disabled placements", () => {
    expect(offerCopy(example, "replay", "Night Shift")).toContain("Missed Night Shift?");
    const pitch = offerCopy(
      { ...example, replay: { ...example.replay, on: false } },
      "sponsor",
      "Our Conference",
    );
    expect(pitch).toContain("$750 CAD");
    expect(pitch).not.toMatch(/replay|120|4,650/);
    expect(offerCopy({ ...example, live: { ...example.live, price: 0 } }, "live", "Sample")).toContain(
      "free",
    );
  });
});

it("preserves the trailer when adding replay sales to a plan", () => {
  const existing = readPlan(new URLSearchParams("service=corporate&add=trailer"));
  const plan = planWithSales(existing, example);
  expect(readPlan(new URLSearchParams(planQuery(plan))).items).toEqual([
    "trailer",
    "tickets",
    "replay",
    "sponsor",
  ]);
});
