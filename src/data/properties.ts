/**
 * BASE DEMONSTRATIVA — IMOBILIÁRIA LUA SOL
 * ------------------------------------------------------------------
 * Todos os imóveis abaixo são FICTÍCIOS e existem apenas para demonstrar
 * a experiência do site. Nenhum deles representa um imóvel real da
 * Imobiliária Lua Sol, de outra imobiliária ou de terceiros.
 *
 * - Não há endereços reais, proprietários, valores de condomínio ou
 *   disponibilidade reais nesta base.
 * - As localizações usam apenas cidade e uma região genérica ("Zona leste",
 *   "Região central"), sem nome de bairro ou rua.
 * - As fotografias são ilustrativas, de banco de imagens (Pexels), não
 *   correspondem aos imóveis descritos e podem se repetir entre anúncios
 *   demonstrativos diferentes.
 *
 * Cada foto tem um `room` (ambiente), usado para explorar a casa por
 * ambientes. Para usar dados reais: substitua o array `PROPERTIES` mantendo
 * o formato de `Property` (ou adapte `src/lib/properties.ts`). Nenhum
 * componente da interface contém dados de imóveis embutidos.
 */

export type Purpose = "venda" | "aluguel";

export type PropertyType =
  | "casa"
  | "sobrado"
  | "apartamento"
  | "terreno"
  | "chacara"
  | "sala-comercial";

export type Photo = {
  /** ID da foto no banco de imagens Pexels (ver `photoUrl` em src/lib/format.ts). */
  id: number;
  /** Ambiente fotografado: "Fachada", "Sala de estar", "Cozinha", "Suíte"… */
  room: string;
  /** Texto alternativo descritivo, obrigatório para acessibilidade. */
  alt: string;
};

export type Property = {
  slug: string;
  ref: string;
  demo: true;
  purpose: Purpose;
  type: PropertyType;
  title: string;
  city: string;
  state: string;
  /** Região genérica dentro da cidade. Nunca um endereço ou bairro real. */
  region: string;
  /** Valor de venda ou aluguel mensal, em reais. */
  price: number;
  /** 0 quando não se aplica (terrenos, salas comerciais). */
  bedrooms: number;
  bathrooms: number;
  parking: number;
  /** Área construída em m² — ou área do terreno quando `type === "terreno"`. */
  area: number;
  /** Área do terreno em m², quando diferente da área construída. */
  landArea?: number;
  features: string[];
  highlights: string[];
  description: string[];
  photos: Photo[];
  featured: boolean;
  /** Ordem de relevância no catálogo. */
  order: number;
};

export const PROPERTIES: Property[] = [
  {
    slug: "casa-ampla-com-piscina-junqueiropolis",
    ref: "LS-001",
    demo: true,
    purpose: "venda",
    type: "casa",
    title: "Casa ampla com piscina e área de convívio",
    city: "Junqueirópolis",
    state: "SP",
    region: "Região central",
    price: 1_850_000,
    bedrooms: 4,
    bathrooms: 4,
    parking: 4,
    area: 320,
    landArea: 610,
    features: [
      "Piscina com deck",
      "Área gourmet coberta",
      "Cozinha planejada",
      "Suíte master com closet",
      "Energia solar",
      "Jardim paisagístico",
      "Garagem automatizada",
      "Aquecimento a gás",
    ],
    highlights: [
      "Living integrado à área externa, com portas de vidro de correr",
      "Quatro suítes com armários planejados",
      "Piscina com deck e iluminação cênica para receber à noite",
      "Rua arborizada e silenciosa, a poucos minutos do comércio",
    ],
    description: [
      "Uma casa pensada para receber. O living se abre por inteiro para a área externa, onde a piscina, o deck e a área gourmet formam um único ambiente — do café da manhã ao jantar com amigos.",
      "No pavimento superior, quatro suítes com armários planejados garantem privacidade para a família inteira. A cozinha, integrada à sala de jantar, tem bancada em pedra e espaço de apoio independente.",
    ],
    photos: [
      {
        id: 39100572,
        room: "Fachada",
        alt: "Casa pitoresca com telhas vermelhas em Bom Jesus dos Perdões, São Paulo, Brasil",
      },
      {
        id: 30628779,
        room: "Sala de estar",
        alt: "Sala de estar aconchegante com paredes de tijolos e decoração moderna no Espírito Santo, Brasil",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Área de jantar elegante em casa no Espírito Santo, Brasil, com móveis modernos",
      },
      {
        id: 30628743,
        room: "Cozinha",
        alt: "Cozinha com elementos de madeira e decoração rústica moderna no Espírito Santo, Brasil",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Quarto aconchegante com decoração moderna e tons quentes em Santa Teresa, Espírito Santo",
      },
      {
        id: 13722816,
        room: "Dormitório",
        alt: "Quarto em São Paulo, Brasil, com cama e luz natural",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira e decoração geométrica no Espírito Santo, Brasil",
      },
      {
        id: 30628785,
        room: "Lavabo",
        alt: "Banheiro rústico com gabinete de madeira no Espírito Santo, Brasil",
      },
      {
        id: 37885737,
        room: "Área externa",
        alt: "Piscina externa serena rodeada por palmeiras e vegetação exuberante",
      },
    ],
    featured: true,
    order: 1,
  },
  {
    slug: "sobrado-contemporaneo-junqueiropolis",
    ref: "LS-002",
    demo: true,
    purpose: "venda",
    type: "sobrado",
    title: "Sobrado contemporâneo em rua tranquila",
    city: "Junqueirópolis",
    state: "SP",
    region: "Zona leste",
    price: 1_190_000,
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    area: 218,
    landArea: 360,
    features: [
      "Sala com pé-direito duplo",
      "Cozinha integrada",
      "Varanda gourmet",
      "Armários planejados",
      "Lavabo",
      "Quintal com churrasqueira",
      "Aquecimento solar",
    ],
    highlights: [
      "Fachada em volumes limpos, com iluminação embutida",
      "Três dormitórios, sendo uma suíte com sacada",
      "Rua sem saída, com pouco tráfego de veículos",
      "Região residencial consolidada, a cinco minutos do centro",
    ],
    description: [
      "Um sobrado de linhas retas e ambientes generosos, onde a sala de estar de pé-direito duplo recebe luz natural durante quase todo o dia. A cozinha integrada se conecta à varanda gourmet, criando um percurso fluido entre os ambientes.",
      "No andar de cima, três dormitórios — um deles suíte com sacada — e um banheiro de apoio. O quintal, com churrasqueira e espaço livre, completa a área de convívio.",
    ],
    photos: [
      {
        id: 38954516,
        room: "Fachada",
        alt: "Fachada de casa colonial com palmeiras em Natal, Brasil, durante o dia",
      },
      {
        id: 30628779,
        room: "Sala de estar",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628728,
        room: "Sala de jantar",
        alt: "Espaço de jantar rústico em cabana de madeira no Espírito Santo, Brasil",
      },
      {
        id: 30628747,
        room: "Cozinha",
        alt: "Cozinha com elementos de madeira no Espírito Santo, Brasil",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Quarto aconchegante com decoração moderna em Santa Teresa, Espírito Santo",
      },
      {
        id: 13722816,
        room: "Dormitório",
        alt: "Quarto em São Paulo, Brasil, com cama e luz natural",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira no Espírito Santo, Brasil",
      },
      {
        id: 30628779,
        room: "Escritório",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
    ],
    featured: true,
    order: 2,
  },
  {
    slug: "casa-terrea-com-varanda-junqueiropolis",
    ref: "LS-003",
    demo: true,
    purpose: "venda",
    type: "casa",
    title: "Casa térrea com varanda e jardim",
    city: "Junqueirópolis",
    state: "SP",
    region: "Região central",
    price: 590_000,
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    area: 142,
    landArea: 300,
    features: [
      "Varanda com deck",
      "Sala em dois ambientes",
      "Cozinha com armários",
      "Quintal arborizado",
      "Churrasqueira",
      "Portão eletrônico",
    ],
    highlights: [
      "Entrada com varanda e forro de madeira, voltada para o pôr do sol",
      "Três dormitórios em planta térrea, sem escadas",
      "Quintal com árvores adultas e boa ventilação",
      "Poucos minutos a pé do comércio central",
    ],
    description: [
      "Uma casa térrea de proporções generosas, com varanda na frente e quintal nos fundos. A sala, dividida em dois ambientes, acomoda estar e jantar sem apertos, e a cozinha já conta com armários instalados.",
      "Os três dormitórios ficam em uma ala reservada da casa. O quintal arborizado tem churrasqueira e espaço de sobra para o jardim, a horta ou uma futura ampliação.",
    ],
    photos: [
      {
        id: 40640499,
        room: "Fachada",
        alt: "Fachada amarela rústica de casa em Alfredo Wagner, Santa Catarina, Brasil",
      },
      {
        id: 30628779,
        room: "Sala de estar",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Área de jantar elegante em casa no Espírito Santo, Brasil, com móveis modernos",
      },
      {
        id: 30628743,
        room: "Cozinha",
        alt: "Cozinha com elementos de madeira e decoração rústica moderna no Espírito Santo, Brasil",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Quarto aconchegante com decoração moderna em Santa Teresa, Espírito Santo",
      },
      {
        id: 13722816,
        room: "Quarto",
        alt: "Quarto em São Paulo, Brasil, com cama e luz natural",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira no Espírito Santo, Brasil",
      },
      {
        id: 29334485,
        room: "Quintal",
        alt: "Pátio brasileiro moderno com piscina e área de estar",
      },
    ],
    featured: true,
    order: 3,
  },
  {
    slug: "casa-para-locacao-com-area-gourmet-junqueiropolis",
    ref: "LS-004",
    demo: true,
    purpose: "aluguel",
    type: "casa",
    title: "Casa para locação com área gourmet",
    city: "Junqueirópolis",
    state: "SP",
    region: "Zona oeste",
    price: 2_800,
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    area: 165,
    landArea: 330,
    features: [
      "Área gourmet coberta",
      "Cozinha com despensa",
      "Armários instalados",
      "Quintal murado",
      "Pergolado externo",
      "Aceita animais de pequeno porte",
    ],
    highlights: [
      "Pronta para morar, com armários e aquecedor já instalados",
      "Entrada com iluminação embutida e jardim de baixo consumo",
      "Bairro residencial com saída fácil para a rodovia",
      "Condições de locação apresentadas no atendimento",
    ],
    description: [
      "Casa de rua com entrada iluminada e área gourmet coberta nos fundos — um espaço pensado para o fim de semana. A sala se integra à cozinha e à área de serviço, deixando o dia a dia mais prático.",
      "São três dormitórios, dois banheiros e duas vagas, com armários instalados e quintal murado. Uma opção confortável para quem busca locação na região central da cidade.",
    ],
    photos: [
      {
        id: 40536058,
        room: "Fachada",
        alt: "Bela fachada amarela de casa com arquitetura tradicional em Alfredo Wagner, Santa Catarina",
      },
      {
        id: 30628779,
        room: "Sala de estar",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Área de jantar elegante em casa no Espírito Santo, Brasil, com móveis modernos",
      },
      {
        id: 30628747,
        room: "Cozinha",
        alt: "Cozinha com elementos de madeira no Espírito Santo, Brasil",
      },
      {
        id: 37885737,
        room: "Área externa",
        alt: "Piscina externa serena rodeada por palmeiras e vegetação exuberante",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Quarto aconchegante com decoração moderna em Santa Teresa, Espírito Santo",
      },
      {
        id: 13722816,
        room: "Quarto",
        alt: "Quarto em São Paulo, Brasil, com cama e luz natural",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira no Espírito Santo, Brasil",
      },
      {
        id: 37885737,
        room: "Quintal",
        alt: "Piscina externa serena rodeada por palmeiras e vegetação exuberante",
      },
    ],
    featured: true,
    order: 4,
  },
  {
    slug: "apartamento-iluminado-junqueiropolis",
    ref: "LS-005",
    demo: true,
    purpose: "aluguel",
    type: "apartamento",
    title: "Apartamento iluminado a poucos minutos do centro",
    city: "Junqueirópolis",
    state: "SP",
    region: "Região central",
    price: 1_450,
    bedrooms: 2,
    bathrooms: 1,
    parking: 1,
    area: 68,
    features: [
      "Varanda com churrasqueira",
      "Andar alto",
      "Elevador",
      "Sala em dois ambientes",
      "Cozinha com cooktop e coifa",
      "Vaga coberta",
    ],
    highlights: [
      "Dois dormitórios com boa entrada de luz",
      "Sala integrada à varanda",
      "Vista aberta para a região central",
      "Despesas de condomínio apresentadas no atendimento",
    ],
    description: [
      "Apartamento de dois dormitórios em andar alto, com sala integrada à varanda e cozinha equipada com cooktop e coifa. Os ambientes são compactos e bem distribuídos, sem corredores desperdiçados.",
      "O edifício tem elevador e vaga coberta, e a localização permite resolver o dia a dia a pé: comércio, serviços e ponto de ônibus estão nas redondezas.",
    ],
    photos: [
      {
        id: 38954516,
        room: "Fachada",
        alt: "Fachada de casa colonial com palmeiras em Natal, Brasil, durante o dia",
      },
      {
        id: 30628779,
        room: "Sacadas",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628779,
        room: "Sala de estar",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Área de jantar elegante em casa no Espírito Santo, Brasil, com móveis modernos",
      },
      {
        id: 30628747,
        room: "Cozinha",
        alt: "Cozinha com elementos de madeira no Espírito Santo, Brasil",
      },
      {
        id: 30767888,
        room: "Quarto",
        alt: "Quarto aconchegante com decoração moderna em Santa Teresa, Espírito Santo",
      },
      {
        id: 13722816,
        room: "Dormitório",
        alt: "Quarto em São Paulo, Brasil, com cama e luz natural",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira no Espírito Santo, Brasil",
      },
    ],
    featured: true,
    order: 5,
  },
  {
    slug: "conjunto-comercial-duas-salas-junqueiropolis",
    ref: "LS-006",
    demo: true,
    purpose: "venda",
    type: "sala-comercial",
    title: "Conjunto comercial com duas salas",
    city: "Junqueirópolis",
    state: "SP",
    region: "Região central",
    price: 420_000,
    bedrooms: 0,
    bathrooms: 2,
    parking: 2,
    area: 96,
    features: [
      "Duas salas independentes",
      "Recepção",
      "Lavabo em cada sala",
      "Ar-condicionado instalado",
      "Fachada com vitrine",
      "Duas vagas de estacionamento",
    ],
    highlights: [
      "Ponto comercial em rua de boa circulação",
      "Salas com divisórias e tratamento acústico",
      "Ideal para consultórios ou escritórios de pequeno porte",
      "Entrada independente, sem escadas",
    ],
    description: [
      "Conjunto comercial no térreo, dividido em duas salas independentes com lavabo próprio, além de uma recepção que pode ser compartilhada. Os ambientes já têm ar-condicionado instalado e fachada com vitrine.",
      "A planta flexível permite atender dois negócios ao mesmo tempo ou unificar tudo em um único escritório. Duas vagas de estacionamento acompanham a unidade.",
    ],
    photos: [
      {
        id: 30628779,
        room: "Recepção",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628779,
        room: "Sala de trabalho",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628779,
        room: "Sala de reuniões",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628779,
        room: "Sala de atendimento",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 38954516,
        room: "Sala 2",
        alt: "Fachada de casa colonial com palmeiras em Natal, Brasil, durante o dia",
      },
    ],
    featured: false,
    order: 6,
  },
  {
    slug: "terreno-plano-loteamento-junqueiropolis",
    ref: "LS-007",
    demo: true,
    purpose: "venda",
    type: "terreno",
    title: "Terreno plano em loteamento consolidado",
    city: "Junqueirópolis",
    state: "SP",
    region: "Zona sul",
    price: 175_000,
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    area: 300,
    features: [
      "Topografia plana",
      "Lote de esquina",
      "Água, luz e esgoto na rua",
      "Guias e sarjetas concluídas",
      "Ruas asfaltadas",
      "Pronto para construir",
    ],
    highlights: [
      "Metragem adequada para casa térrea com quintal",
      "Quadra residencial já ocupada em grande parte",
      "Boa posição solar, com frente para o nascente",
      "Documentação regular e pronta para transferência",
    ],
    description: [
      "Lote de esquina com 300 m², topografia plana e frente para o nascente. O loteamento já está consolidado, com ruas asfaltadas, guias, sarjetas e redes de água, luz e esgoto na via.",
      "A metragem permite construir uma casa térrea com três dormitórios e ainda preservar um quintal generoso. Uma base simples para começar a construir sem surpresas de terraplenagem.",
    ],
    photos: [
      {
        id: 37885737,
        room: "Terreno",
        alt: "Piscina externa serena rodeada por palmeiras e vegetação exuberante",
      },
      {
        id: 29334485,
        room: "Terreno",
        alt: "Pátio brasileiro moderno com piscina e área de estar",
      },
      {
        id: 36675535,
        room: "Terreno",
        alt: "Casa rural tradicional em meio à exuberante paisagem campestre brasileira, Pelotas",
      },
      {
        id: 39100572,
        room: "Entorno",
        alt: "Casa pitoresca com telhas vermelhas em Bom Jesus dos Perdões, São Paulo, Brasil",
      },
    ],
    featured: false,
    order: 7,
  },
  {
    slug: "chacara-com-pomar-junqueiropolis",
    ref: "LS-008",
    demo: true,
    purpose: "venda",
    type: "chacara",
    title: "Chácara com pomar e área de lazer",
    city: "Junqueirópolis",
    state: "SP",
    region: "Zona rural",
    price: 980_000,
    bedrooms: 3,
    bathrooms: 2,
    parking: 4,
    area: 180,
    landArea: 12_000,
    features: [
      "Casa-sede com três dormitórios",
      "Pomar formado",
      "Curso d'água na propriedade",
      "Galpão de apoio",
      "Estrada vicinal próxima à cidade",
      "Energia elétrica na propriedade",
    ],
    highlights: [
      "Doze mil m² com pasto e reserva de vegetação nativa",
      "Casa-sede com varanda voltada para o pôr do sol",
      "Terreno levemente ondulado, de solo fértil",
      "A poucos minutos da área urbana, com acesso por estrada vicinal",
    ],
    description: [
      "Uma chácara de 12 mil m² a poucos minutos da cidade, com casa-sede de três dormitórios, varanda voltada para o pôr do sol e galpão de apoio. O pomar já formado e o curso d'água que corta a propriedade dão o tom do lugar.",
      "Parte da área está em pasto e parte preservada com vegetação nativa. Um endereço para quem procura moradia definitiva no campo sem abrir mão da proximidade com o centro.",
    ],
    photos: [
      {
        id: 39100572,
        room: "Vista geral",
        alt: "Casa pitoresca com telhas vermelhas em Bom Jesus dos Perdões, São Paulo, Brasil",
      },
      {
        id: 36675535,
        room: "Sede",
        alt: "Casa de campo rústica em meio à exuberante paisagem campestre brasileira, Pelotas",
      },
      {
        id: 41231991,
        room: "Sede",
        alt: "Casa de campo rústica no interior de Pernambuco, cercada por campos verdejantes",
      },
      {
        id: 39100572,
        room: "Área verde",
        alt: "Casa pitoresca com telhas vermelhas em Bom Jesus dos Perdões, São Paulo, Brasil",
      },
      {
        id: 40957873,
        room: "Entorno",
        alt: "Casa de campo rústica em Pernambuco ao pôr do sol",
      },
      {
        id: 37885737,
        room: "Entorno",
        alt: "Piscina externa serena rodeada por palmeiras e vegetação exuberante",
      },
    ],
    featured: false,
    order: 8,
  },
  {
    slug: "sobrado-com-piscina-dracena",
    ref: "LS-009",
    demo: true,
    purpose: "aluguel",
    type: "sobrado",
    title: "Sobrado com piscina e quintal amplo",
    city: "Dracena",
    state: "SP",
    region: "Zona sul",
    price: 3_200,
    bedrooms: 4,
    bathrooms: 3,
    parking: 3,
    area: 240,
    landArea: 420,
    features: [
      "Piscina com prainha",
      "Quintal murado",
      "Varanda gourmet integrada",
      "Suíte master com closet",
      "Escritório no térreo",
      "Garagem para três carros",
      "Jardim com irrigação",
    ],
    highlights: [
      "Ambientes amplos, com pé-direito alto na sala",
      "Quintal com piscina e espaço livre para as crianças",
      "Rua residencial arborizada",
      "Locação com análise e contrato acompanhados pela imobiliária",
    ],
    description: [
      "Sobrado de quatro dormitórios com piscina no quintal e uma área de convívio que integra varanda gourmet, sala de jantar e cozinha. No térreo, um escritório independente resolve o trabalho em casa sem invadir a rotina da família.",
      "No pavimento superior ficam a suíte master com closet e os outros três dormitórios. O quintal murado, com piscina e jardim irrigado, é o ponto de encontro da casa nos dias de calor.",
    ],
    photos: [
      {
        id: 38954516,
        room: "Fachada",
        alt: "Fachada de casa colonial com palmeiras em Natal, Brasil, durante o dia",
      },
      {
        id: 37885737,
        room: "Área externa",
        alt: "Piscina externa serena rodeada por palmeiras e vegetação exuberante",
      },
      {
        id: 29334485,
        room: "Piscina",
        alt: "Pátio brasileiro moderno com piscina e área de estar",
      },
      {
        id: 30628779,
        room: "Sala de estar",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Área de jantar elegante em casa no Espírito Santo, Brasil, com móveis modernos",
      },
      {
        id: 30628743,
        room: "Cozinha",
        alt: "Cozinha com elementos de madeira e decoração rústica moderna no Espírito Santo, Brasil",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Quarto aconchegante com decoração moderna em Santa Teresa, Espírito Santo",
      },
      {
        id: 13722816,
        room: "Dormitório",
        alt: "Quarto em São Paulo, Brasil, com cama e luz natural",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira no Espírito Santo, Brasil",
      },
    ],
    featured: false,
    order: 9,
  },
  {
    slug: "casa-com-jardim-tupi-paulista",
    ref: "LS-010",
    demo: true,
    purpose: "aluguel",
    type: "casa",
    title: "Casa com jardim, piscina e área de lazer",
    city: "Tupi Paulista",
    state: "SP",
    region: "Região central",
    price: 2_400,
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    area: 150,
    landArea: 320,
    features: [
      "Piscina com deck",
      "Jardim paisagístico",
      "Cozinha com armários",
      "Área gourmet",
      "Portão eletrônico",
      "Aceita animais de pequeno porte",
    ],
    highlights: [
      "Casa cercada por jardim maduro, com piscina e deque de madeira",
      "Ambientes integrados e bem iluminados",
      "Rua tranquila, próxima ao comércio central",
      "Locação com contrato e administração pela imobiliária",
    ],
    description: [
      "Casa de três dormitórios com um jardim maduro ao redor da piscina — um daqueles endereços em que a área externa é tão convidativa quanto a sala. A cozinha já vem com armários e se abre para a área gourmet.",
      "Dois banheiros, duas vagas e um quintal de 320 m² completam a propriedade. Fica em rua tranquila, a poucos minutos do comércio de Tupi Paulista.",
    ],
    photos: [
      {
        id: 40536058,
        room: "Fachada",
        alt: "Bela fachada amarela de casa com arquitetura tradicional em Alfredo Wagner, Santa Catarina",
      },
      {
        id: 30628779,
        room: "Sala de estar",
        alt: "Sala de estar aconchegante com paredes de tijolos no Espírito Santo, Brasil",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Área de jantar elegante em casa no Espírito Santo, Brasil, com móveis modernos",
      },
      {
        id: 30628743,
        room: "Cozinha",
        alt: "Cozinha com elementos de madeira e decoração rústica moderna no Espírito Santo, Brasil",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Quarto aconchegante com decoração moderna em Santa Teresa, Espírito Santo",
      },
      {
        id: 13722816,
        room: "Quarto",
        alt: "Quarto em São Paulo, Brasil, com cama e luz natural",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira no Espírito Santo, Brasil",
      },
      {
        id: 37885737,
        room: "Jardim",
        alt: "Piscina externa serena rodeada por palmeiras e vegetação exuberante",
      },
    ],
    featured: false,
    order: 10,
  },
];
