/** "Presença global" — approved copy and indicators. Edit content here only. */
export const GLOBAL_CONTENT = {
  eyebrow: "PRESENÇA GLOBAL DOS NOSSOS CLIENTES",
  title: "Onde nossos clientes operam",
  emphasis: "operam",
  description:
    "Nossos clientes possuem operações em diversos países, e a ERPO contribui para uma gestão de frota mais eficiente, segura e integrada.",
  mapLabel: "Países e territórios com operações de clientes ERPO",
  directoryLabel: "Operações pelo mundo",
  brazilNote: "Brasil em destaque",
} as const;

export interface GlobalIndicator {
  id: "paises" | "clientes" | "veiculos" | "setores";
  value: string;
  label: string;
}

export const GLOBAL_INDICATORS: GlobalIndicator[] = [
  { id: "paises", value: "+9", label: "países atendidos pelos nossos clientes" },
  { id: "clientes", value: "+100", label: "clientes que confiam na ERPO" },
  { id: "veiculos", value: "+25 mil", label: "veículos gerenciados na nossa plataforma" },
  { id: "setores", value: "Diversos setores", label: "indústria, agronegócio, construção e serviços" },
];
