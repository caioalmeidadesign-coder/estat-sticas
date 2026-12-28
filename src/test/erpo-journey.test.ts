import { describe, expect, it } from "vitest";
import { resolveStage, validateContact, type ContactValues } from "@/components/erpo-journey/journey-data";
const valid: ContactValues = { name: "Ana", company: "Frota teste", role: "Gestora", contact: "ana@example.com", fleet: "40" };
describe("Journey stage selection", () => {
  it("opens 3.0 when no stage is selected", () => { expect(resolveStage(undefined)).toBe("3.0"); });
  it("accepts each published stage", () => { for (const stage of ["3.0", "4.0", "5.0"]) expect(resolveStage(stage)).toBe(stage); });
  it("falls back to 3.0 for an unknown stage", () => { expect(resolveStage("9.0")).toBe("3.0"); });
});
describe("Short contact validation", () => {
  it("requires the five mandatory fields", () => { expect(Object.keys(validateContact({ name: "", company: " ", role: "", contact: "", fleet: "" }))).toHaveLength(5); });
  it("accepts a valid email", () => { expect(validateContact(valid)).toEqual({}); });
  it("accepts WhatsApp with area code", () => { expect(validateContact({ ...valid, contact: "+55 (11) 99999-1234" })).toEqual({}); });
  it("rejects invalid contact information", () => { for (const contact of ["ana@", "12345", "abcdefghij", "1234567890123456"]) expect(validateContact({ ...valid, contact }).contact).toBeDefined(); });
  it("requires a positive whole fleet size", () => { for (const fleet of ["0", "-2", "1.5", "muitos"]) expect(validateContact({ ...valid, fleet }).fleet).toBeDefined(); });
});
