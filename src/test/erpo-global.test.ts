import { describe, expect, it } from "vitest";
import { GLOBAL_CONTENT, GLOBAL_INDICATORS } from "@/components/erpo-global/global-data";
import { MAP_LOCATIONS } from "@/components/erpo-global/map/world-map-data";

describe("Presença global approved content", () => {
  it("keeps the required heading and description", () => {
    expect(GLOBAL_CONTENT.eyebrow).toBe("PRESENÇA GLOBAL DOS NOSSOS CLIENTES");
    expect(GLOBAL_CONTENT.title).toBe("Onde nossos clientes operam");
    expect(GLOBAL_CONTENT.emphasis).toBe("operam");
    expect(GLOBAL_CONTENT.description).toBe(
      "Nossos clientes possuem operações em diversos países, e a ERPO contribui para uma gestão de frota mais eficiente, segura e integrada.",
    );
  });

  it("includes every country and territory named in the brief", () => {
    expect(MAP_LOCATIONS.map((location) => location.name)).toEqual([
      "Canadá",
      "Estados Unidos",
      "Países Baixos",
      "Brasil",
      "Peru",
      "Paraguai",
      "Índia",
      "China",
      "Hong Kong",
    ]);
  });

  it("keeps the four complementary indicators exactly as supplied", () => {
    expect(GLOBAL_INDICATORS.map((indicator) => [indicator.value, indicator.label])).toEqual([
      ["+8", "países atendidos pelos nossos clientes"],
      ["+100", "clientes que confiam na ERPO"],
      ["+25 mil", "veículos gerenciados na nossa plataforma"],
      ["Diversos setores", "indústria, agronegócio, construção e serviços"],
    ]);
  });
});
