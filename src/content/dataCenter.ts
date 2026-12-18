import { site } from "@/content/site";

/**
 * Manifestação pública sobre o Data Center previsto para Barão Geraldo.
 * Todo o texto abaixo reproduz o conteúdo do próprio formulário oficial;
 * não acrescentar números, resultados ou posicionamentos que não estejam nele.
 */
export const dataCenter = {
  path: "/data-center",
  kicker: "Manifestação pública",
  title: "Campinas não quer Data Center sem estudos de impacto!",
  shortTitle: "Data Center sem estudos de impacto, não!",
  summary:
    "Uma manifestação de cidadãos e cidadãs que pedem transparência, estudos técnicos completos e avaliação dos impactos ambientais e sociais do Data Center previsto para Barão Geraldo, em Campinas.",
  recipients: [
    "Prefeitura Municipal de Campinas",
    "Câmara Municipal de Campinas",
    "Ministério Público do Estado de São Paulo",
  ],
  context: [
    "Cidadãos e cidadãs de Campinas manifestam preocupação com a implantação do empreendimento de Data Center previsto para Barão Geraldo.",
    "Um empreendimento dessa dimensão exige estudos técnicos completos, transparência e avaliação dos possíveis impactos ambientais e sociais.",
  ],
  concerns: [
    "Consumo de água",
    "Consumo de energia",
    "Biodiversidade",
    "Recursos naturais",
    "Infraestrutura urbana",
  ],
  right:
    "A população tem o direito de conhecer os impactos desse projeto e participar das decisões que afetam o território onde vive.",
  demands: [
    "Que não haja avanço na implantação do empreendimento sem a conclusão, divulgação e análise dos estudos de impacto necessários.",
    "A ampla divulgação dos estudos ambientais e do Estudo de Impacto de Vizinhança, incluindo pareceres técnicos e condicionantes.",
    "A realização de audiência pública, garantindo a participação dos moradores e da sociedade civil.",
    "Transparência sobre o consumo previsto de água e energia e seus impactos sobre os recursos naturais.",
    "Avaliação dos impactos sobre a biodiversidade, o solo, os recursos hídricos e as comunidades do entorno.",
  ],
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSd80_FxAg1QyyMJwYLNw7pmoGkPQXuftAOTlbruDTquzIPwFQ/viewform?usp=publish-editor",
  signLabel: "Assinar a manifestação",
  pageUrl: `${site.domain}/data-center`,
  shareText:
    "Campinas não quer Data Center sem estudos de impacto! Assine a manifestação por transparência e estudos completos sobre o Data Center previsto para Barão Geraldo:",
} as const;
