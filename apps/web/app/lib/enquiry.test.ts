import { describe, expect, it } from "vitest";
import { mailLink, productMessage, telLink, whatsappLink } from "./enquiry";

describe("enquiry links", () => {
  it("prefills WhatsApp with the product and brand, safely encoded", () => {
    const url = whatsappLink(productMessage("Timing belt & kit", "Gates"));
    expect(url.startsWith("https://wa.me/919645765816?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1]);
    expect(text).toContain("Timing belt & kit");
    expect(text).toContain("Gates");
    expect(url).not.toContain("&kit");
  });
  it("builds mail and phone links", () => {
    expect(mailLink("Part enquiry", "Hi there")).toMatch(/^mailto:goodwillmotorcorporation@gmail\.com\?subject=Part%20enquiry&body=Hi%20there$/);
    expect(telLink("+914847965816")).toBe("tel:+914847965816");
  });
});
