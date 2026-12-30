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
 *   correspondem aos imóveis descritos e foram escolhidas para combinar com
 *   cada ambiente e categoria, em estética compatível com o interior paulista.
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
        alt: "Casa com telhas vermelhas e fachada clara, típica do interior paulista",
      },
      {
        id: 28542165,
        room: "Sala de estar",
        alt: "Sala de estar moderna e aconchegante com luz natural",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Sala de jantar com mesa de madeira e decoração acolhedora",
      },
      {
        id: 30628743,
        room: "Cozinha",
        alt: "Cozinha com bancada de madeira e armários rústicos",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Suíte aconchegante com cama de casal e tons quentes",
      },
      {
        id: 30767893,
        room: "Dormitório",
        alt: "Dormitório com decoração rústica e iluminação suave",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro com gabinete de madeira e acabamento rústico",
      },
      {
        id: 30767879,
        room: "Lavabo",
        alt: "Lavabo com parede de tijolos aparentes e pia compacta",
      },
      {
        id: 9056658,
        room: "Área externa",
        alt: "Piscina cercada por gramado e área de convívio",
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
        id: 15391694,
        room: "Fachada",
        alt: "Fachada contemporânea de sobrado com varanda e vegetação",
      },
      {
        id: 28542159,
        room: "Sala de estar",
        alt: "Sala de estar iluminada com sofá e janelas amplas",
      },
      {
        id: 35430055,
        room: "Sala de jantar",
        alt: "Sala de jantar integrada com ventilador de teto e luz natural",
      },
      {
        id: 17735415,
        room: "Cozinha",
        alt: "Cozinha com armários de madeira e ilha central",
      },
      {
        id: 30767895,
        room: "Suíte",
        alt: "Suíte com cama de casal e acabamento em madeira",
      },
      {
        id: 29087901,
        room: "Dormitório",
        alt: "Quarto em tons bege com cortinas claras",
      },
      {
        id: 28542168,
        room: "Banheiro",
        alt: "Banheiro contemporâneo em tons neutros",
      },
      {
        id: 28542209,
        room: "Escritório",
        alt: "Canto de trabalho e leitura junto a porta aberta",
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
        id: 41457778,
        room: "Fachada",
        alt: "Casa térrea com telhado de telhas e muro claro em Atibaia, interior de São Paulo",
      },
      {
        id: 28542161,
        room: "Sala de estar",
        alt: "Sala de estar clara com poltrona e quadros",
      },
      {
        id: 6585599,
        room: "Sala de jantar",
        alt: "Sala integrada com mesa de jantar e sofá",
      },
      {
        id: 2115886,
        room: "Cozinha",
        alt: "Cozinha modular clara com armários brancos",
      },
      {
        id: 30767880,
        room: "Suíte",
        alt: "Suíte com cama de casal e mobiliário de madeira",
      },
      {
        id: 28542174,
        room: "Quarto",
        alt: "Quarto minimalista com cama e luz suave",
      },
      {
        id: 30767879,
        room: "Banheiro",
        alt: "Banheiro rústico com parede de tijolos aparentes",
      },
      {
        id: 39369927,
        room: "Quintal",
        alt: "Varanda com poltronas de vime e paredes em tom terracota",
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
        id: 27567060,
        room: "Fachada",
        alt: "Casa térrea de fachada verde com árvore frondosa na frente",
      },
      {
        id: 41219424,
        room: "Sala de estar",
        alt: "Sala de estar acolhedora com decoração rústica",
      },
      {
        id: 30628748,
        room: "Sala de jantar",
        alt: "Área de jantar e cozinha integradas com ilha de madeira",
      },
      {
        id: 30628747,
        room: "Cozinha",
        alt: "Cozinha com bancada ampla e prateleiras de madeira",
      },
      {
        id: 37885736,
        room: "Área externa",
        alt: "Piscina no quintal com espreguiçadeiras e área verde",
      },
      {
        id: 30767884,
        room: "Suíte",
        alt: "Suíte com cama de casal e iluminação quente",
      },
      {
        id: 30708769,
        room: "Quarto",
        alt: "Quarto aconchegante com iluminação indireta",
      },
      {
        id: 28542168,
        room: "Banheiro",
        alt: "Banheiro moderno com acabamento limpo",
      },
      {
        id: 9056670,
        room: "Quintal",
        alt: "Jardim com piscina e área de lazer ao ar livre",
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
        id: 38268732,
        room: "Fachada",
        alt: "Fachada de edifício residencial com varandas",
      },
      {
        id: 28542209,
        room: "Sacadas",
        alt: "Porta aberta para varanda e cadeira junto à luz natural",
      },
      {
        id: 3935315,
        room: "Sala de estar",
        alt: "Sala iluminada com janela em arco e sofá",
      },
      {
        id: 6585599,
        room: "Sala de jantar",
        alt: "Sala integrada com mesa de jantar e sofá",
      },
      {
        id: 2115886,
        room: "Cozinha",
        alt: "Cozinha planejada em tons claros",
      },
      {
        id: 29087901,
        room: "Quarto",
        alt: "Quarto claro em tons bege",
      },
      {
        id: 28542174,
        room: "Dormitório",
        alt: "Dormitório minimalista mobiliado",
      },
      {
        id: 28542168,
        room: "Banheiro",
        alt: "Banheiro com acabamento contemporâneo",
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
        id: 6794931,
        room: "Recepção",
        alt: "Corredor de recepção com portas de vidro",
      },
      {
        id: 6794968,
        room: "Sala de trabalho",
        alt: "Sala de trabalho com mesa e cadeiras",
      },
      {
        id: 6794971,
        room: "Sala de reuniões",
        alt: "Sala de reuniões com mesa central e poltronas",
      },
      {
        id: 8102300,
        room: "Sala de atendimento",
        alt: "Sala de atendimento iluminada com mesa",
      },
      {
        id: 20390772,
        room: "Sala 2",
        alt: "Segunda sala com mesa de reuniões e tela de projeção",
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
        id: 4525178,
        room: "Terreno",
        alt: "Terreno plano cercado, pronto para construção",
      },
      {
        id: 37520984,
        room: "Terreno",
        alt: "Lote aberto em loteamento residencial",
      },
      {
        id: 33356449,
        room: "Terreno",
        alt: "Terreno com gramado e árvores no entorno",
      },
      {
        id: 9702427,
        room: "Entorno",
        alt: "Rua arborizada e lotes vizinhos",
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
        id: 34726371,
        room: "Vista geral",
        alt: "Paisagem rural com casa de telhado vermelho e área verde",
      },
      {
        id: 36675535,
        room: "Sede",
        alt: "Casa de campo com árvore frondosa no quintal",
      },
      {
        id: 41227784,
        room: "Sede",
        alt: "Casa rural singela cercada por vegetação",
      },
      {
        id: 28387811,
        room: "Área verde",
        alt: "Caminho de terra entre árvores frutíferas",
      },
      {
        id: 9351346,
        room: "Entorno",
        alt: "Estrada de terra junto ao pomar",
      },
      {
        id: 18799951,
        room: "Entorno",
        alt: "Quintal rural com árvore frutífera e área gramada",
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
        id: 28652352,
        room: "Fachada",
        alt: "Sobrado contemporâneo com piscina e área externa",
      },
      {
        id: 28652349,
        room: "Área externa",
        alt: "Área externa com piscina e fachada do sobrado",
      },
      {
        id: 9056658,
        room: "Piscina",
        alt: "Piscina com gramado ao redor",
      },
      {
        id: 28542159,
        room: "Sala de estar",
        alt: "Sala de estar clara com luz natural",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Sala de jantar com mesa de madeira",
      },
      {
        id: 30628743,
        room: "Cozinha",
        alt: "Cozinha com bancada de madeira",
      },
      {
        id: 30767885,
        room: "Suíte",
        alt: "Suíte com cama de casal e decoração quente",
      },
      {
        id: 30708771,
        room: "Dormitório",
        alt: "Dormitório aconchegante com acabamento em madeira",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira",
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
        id: 23856752,
        room: "Fachada",
        alt: "Casa de alvenaria com telhado de telhas e jardim lateral",
      },
      {
        id: 39369927,
        room: "Sala de estar",
        alt: "Ambiente de convívio com poltronas de vime e tom terracota",
      },
      {
        id: 30628741,
        room: "Sala de jantar",
        alt: "Sala de jantar com mesa de madeira e decoração acolhedora",
      },
      {
        id: 30628743,
        room: "Cozinha",
        alt: "Cozinha com bancada de madeira e armários rústicos",
      },
      {
        id: 30767888,
        room: "Suíte",
        alt: "Suíte aconchegante com cama de casal e tons quentes",
      },
      {
        id: 30708773,
        room: "Quarto",
        alt: "Quarto com decoração simples e iluminação quente",
      },
      {
        id: 30628785,
        room: "Banheiro",
        alt: "Banheiro rústico com gabinete de madeira",
      },
      {
        id: 10672001,
        room: "Jardim",
        alt: "Piscina no jardim com quiosque e vegetação",
      },
    ],
    featured: false,
    order: 10,
  },
];
