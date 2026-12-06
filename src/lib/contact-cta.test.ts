import { describe, expect, it } from "vitest";
import { getContactPath } from "./contact-cta";

describe("getContactPath", () => {
  it("sends event pages to the corporate inquiry", () => {
    expect(getContactPath("/corporate-events")).toBe("/contact/corporate");
  });

  it("sends the memorial page to the funeral inquiry", () => {
    expect(getContactPath("/funerallivestreaming")).toBe("/contact/funerals");
  });

  it("sends wedding and pricing pages to the wedding inquiry", () => {
    expect(getContactPath("/weddings")).toBe("/contact/weddings");
    expect(getContactPath("/pricing")).toBe("/contact/weddings");
  });

  it("sends the homepage and generic pages to the contact chooser", () => {
    expect(getContactPath("/")).toBe("/contact");
    expect(getContactPath("/home")).toBe("/contact");
    expect(getContactPath("/about")).toBe("/contact");
  });
});
