import { describe, it, expect } from "vitest";
import { calendar, torontoInstants, viewingLink } from "./invitation";

describe("guest invitations", () => {
  it("handles winter, summer and crossing midnight in Toronto regardless of the host device zone", () => {
    expect(torontoInstants("2027-01-03", "21:00")[0].toISOString()).toBe("2027-01-04T02:00:00.000Z");
    expect(torontoInstants("2027-07-04", "15:30")[0].toISOString()).toBe("2027-07-04T19:30:00.000Z");
  });
  it("rejects a missing hour and offers both instants for a repeated one", () => {
    expect(torontoInstants("2027-03-14", "02:30")).toEqual([]);
    expect(torontoInstants("2027-11-07", "01:30").map((d) => d.getUTCHours())).toEqual([5, 6]);
  });
  it("requires an HTTPS viewing link without embedded credentials", () => {
    expect(viewingLink("javascript:alert(1)")).toBe("");
    expect(viewingLink("https://user:secret@example.test")).toBe("");
    expect(viewingLink("https://example.test/room?id=1")).toBe("https://example.test/room?id=1");
  });
  it("creates a private UTC calendar event and folds UTF-8 safely", () => {
    const file = calendar(
      "Friends, family;\n" + "🎉".repeat(50),
      new Date("2027-07-04T19:30:00.000Z"),
      90,
      "https://example.test/room",
    );
    expect(file).toContain("SUMMARY:Friends\\, family\\;\\n");
    expect(file).toContain("DTEND:20270704T210000Z");
    expect(file).toContain("CLASS:PRIVATE");
    expect(file.split("\r\n").every((line) => new TextEncoder().encode(line).length <= 75)).toBe(true);
    expect(file.replace(/\r\n /g, "")).toContain("🎉".repeat(50));
  });
});
