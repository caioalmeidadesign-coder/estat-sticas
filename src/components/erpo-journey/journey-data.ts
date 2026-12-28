export type StageId = "3.0" | "4.0" | "5.0";
export interface JourneyStage {
  id: StageId;
  title: string;
  situation: string;
  signals: readonly string[];
  next: string;
}
export const JOURNEY_CONTENT = {
  eyebrow: "A Jornada ERPO",
  title: "Em que estágio de maturidade está sua operação?",
  subtitle: "Informações dispersas, alertas tardios e decisões sem histórico indicam pontos que a gestão pode desenvolver. Identifique o cenário mais próximo da sua rotina.",
  ctaTitle: "Entre em contato e descubra em que estágio de maturidade está sua operação",
  ctaText: "Um especialista da ERPO analisa com você as rotinas atuais e os próximos pontos de evolução.",
  button: "Falar com um especialista",
  success: "Recebemos seu contato. Um especialista da ERPO vai conversar com você sobre o momento da sua operação.",
} as const;
export const JOURNEY_STAGES: readonly JourneyStage[] = [
  // O texto do estágio 3.0 ainda será validado pela ERPO.
  { id: "3.0", title: "Controle por área", situation: "Cada área registra as próprias informações em planilhas ou sistemas separados.", signals: ["Os dados de manutenção, abastecimento e documentos não se conversam", "Consolidar um relatório exige conferência manual", "Vencimentos e falhas são percebidos tarde"], next: "Reunir os dados da operação em um só lugar." },
  { id: "4.0", title: "Dados integrados e automação", situation: "A operação reúne informações em um só lugar e automatiza rotinas.", signals: ["A equipe consulta o histórico de qualquer lugar", "Eventos são acompanhados em tempo real", "Alertas chegam no momento de agir"], next: "Usar os dados acumulados para identificar padrões." },
  { id: "5.0", title: "Decisão apoiada por IA", situation: "Os gestores consultam a operação com o apoio da ERPO IA.", signals: ["Perguntas sobre a operação são feitas diretamente à IA", "Padrões são identificados a partir dos dados", "Sugestões apoiam decisões com mais precisão"], next: "Ampliar o uso das análises nas decisões de cada área." },
];
export function resolveStage(value: string | undefined): StageId {
  return JOURNEY_STAGES.find((stage) => stage.id === value)?.id ?? "3.0";
}
export const CONTACT_FIELDS = [
  { name: "name", label: "Nome", type: "text", autocomplete: "name" },
  { name: "company", label: "Empresa", type: "text", autocomplete: "organization" },
  { name: "role", label: "Cargo", type: "text", autocomplete: "organization-title" },
  { name: "contact", label: "E-mail ou WhatsApp", type: "text", autocomplete: "off" },
  { name: "fleet", label: "Tamanho da frota", type: "number", autocomplete: "off" },
] as const;
export type ContactField = (typeof CONTACT_FIELDS)[number]["name"];
export type ContactValues = Record<ContactField, string>;
export function validateContact(values: ContactValues): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const field of CONTACT_FIELDS) {
    if (!values[field.name].trim()) errors[field.name] = `Preencha ${field.label.toLowerCase()}.`;
  }
  const contact = values.contact.trim();
  if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !(/^\+?[\d\s().-]+$/.test(contact) && contact.replace(/\D/g, "").length >= 10 && contact.replace(/\D/g, "").length <= 15)) {
    errors.contact = "Informe um e-mail válido ou WhatsApp com DDD.";
  }
  if (values.fleet.trim() && (!/^\d+$/.test(values.fleet) || !Number.isSafeInteger(Number(values.fleet)) || Number(values.fleet) < 1)) errors.fleet = "Informe uma quantidade inteira de veículos, maior que zero.";
  return errors;
}
