export const INTEGRATIONS_CONTENT = {
  eyebrow: "Integrações",
  title: "Integrações que conectam sua operação",
  subtitle: "Conheça as possibilidades de integração da ERPO GIFT com os sistemas e ferramentas que fazem parte da sua operação.",
  hub: "ERPO GIFT",
  closingTitle: "Conectamos os dados que movimentam sua operação",
  closingText: "A integração aproxima informações de diferentes sistemas da gestão de frotas, permitindo que dados de distintas áreas façam parte de uma mesma visão operacional.",
  emphasis: ["Mais conexão entre sistemas.", "Mais integração na gestão."],
} as const;

export const INTEGRATIONS = [
  { id: "erp", title: "Sistemas ERP", text: "Informações administrativas próximas da gestão da frota.", icon: "erp", x: 170, y: 90, path: "M 550 235 L 170 90" },
  { id: "fuel", title: "Cartões de abastecimento", text: "Registros de abastecimento disponíveis para a análise da operação.", icon: "fuel", x: 930, y: 90, path: "M 550 235 L 930 90" },
  { id: "hr", title: "Sistemas de RH", text: "Informações de colaboradores relacionadas às rotinas da frota.", icon: "hr", x: 930, y: 340, path: "M 550 235 L 930 340" },
  { id: "parts", title: "Peças e almoxarifado", text: "Dados de materiais associados à manutenção dos veículos.", icon: "parts", x: 550, y: 450, path: "M 550 235 L 550 450" },
  { id: "drivers", title: "Dados de motoristas", text: "Informações dos condutores reunidas ao contexto operacional.", icon: "drivers", x: 170, y: 340, path: "M 550 235 L 170 340" },
] as const;

export type Integration = (typeof INTEGRATIONS)[number];