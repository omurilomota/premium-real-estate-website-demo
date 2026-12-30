/**
 * Dados institucionais e de contato da Imobiliária Lua Sol.
 *
 * Origem das informações (fontes públicas consultadas antes de desenvolver):
 * - Site atual da empresa (Wix): "Desde 2000", serviços e slogan "A imobiliária de sua confiança".
 * - Guia Comercial de Junqueirópolis, Lista Mais e Página Amarela: telefone, endereço e segmento.
 *
 * Todos os dados abaixo devem ser confirmados com a imobiliária antes de publicar.
 * Não há WhatsApp, e-mail ou horário de atendimento cadastrados porque não foi possível
 * confirmar um canal oficial com segurança. Nada aqui foi inventado.
 */
export const SITE = {
  name: "Imobiliária Lua Sol",
  shortName: "Lua Sol",
  slogan: "A imobiliária de sua confiança",
  foundedYear: 2000,
  founder: "Antonio Parussulo",
  city: "Junqueirópolis",
  state: "SP",
  region: "Junqueirópolis e Oeste Paulista",
  phone: {
    display: "(18) 3841-1132",
    href: "tel:+551838411132",
  },
  address: {
    street: "Rua General Osório, 729",
    city: "Junqueirópolis",
    state: "SP",
    postalCode: "17890-000",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Rua General Osório, 729, Junqueirópolis - SP"),
  },
  /**
   * Números divulgados pela própria imobiliária em seus canais públicos.
   * Aparecem na seção institucional sempre com a devida atribuição.
   */
  numbers: [
    { value: "2000", label: "Ano de fundação" },
    { value: "400+", label: "Locações realizadas*" },
    { value: "1.000", label: "Vendas realizadas*" },
  ],
} as const;
