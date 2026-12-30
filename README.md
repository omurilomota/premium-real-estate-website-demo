# Imobiliária Lua Sol — demonstração de site

Demonstração comercial de um novo site para a **Imobiliária Lua Sol**, de Junqueirópolis/SP.
A experiência é organizada em duas partes bem separadas:

- **A oferta** — os imóveis: página inicial, catálogo e a página de cada imóvel, com fotos por
  ambiente, ficha técnica e contato contextualizado.
- **A imobiliária** — história, serviços e escritório, em uma página própria (`#/imobiliaria`).

Nenhum anúncio exibido é real: todos são fictícios e identificados como demonstrativos.

## Como executar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera dist/index.html (arquivo único)
npm run preview  # serve o build localmente
```

Stack: React 19, Vite 7, TypeScript e Tailwind CSS 4 — sem dependências adicionais de UI ou
roteamento. O roteador é próprio, baseado em hash, para que o build em arquivo único funcione em
qualquer hospedagem estática.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `#/` | Início: hero com busca, destaques, exploração da casa por ambientes, comprar/alugar, proprietários, imobiliária e contato |
| `#/imoveis` | Catálogo com filtros e ordenação (filtros vivem na URL) |
| `#/imoveis?finalidade=venda&cidade=…&tipo=…&preco=…&quartos=…&ordem=…` | Catálogo já filtrado, compartilhável |
| `#/imovel/<slug>` | Página do imóvel: galeria por ambientes, ficha, descrição e contato |
| `#/imobiliaria` | História, serviços e contato da imobiliária |
| `#/?secao=proprietarios`, `#/imobiliaria?secao=contato` | Atalho para uma seção de qualquer página |

Slugs e rotas inválidos têm estado de "não encontrado" com caminho de volta.

## Estrutura

```
src/
  data/properties.ts     base demonstrativa (10 imóveis fictícios, 77 fotos com ambiente)
  data/site.ts           dados institucionais e de contato (com origem documentada)
  lib/                   roteador, SEO, formatação, filtros/ordenação, agrupamento por ambiente, useModal
  components/            Header, Footer, PropertyCard, SearchCard, Gallery, PropertyExplorer,
                         VisitDialog, SmartImage, Logo, Icons, ui
  pages/                 Home, Catalog, Property, Brand
  index.css              tokens da marca, tipografia e movimento
```

## Dados demonstrativos

- **Imóveis e fotos:** `src/data/properties.ts`. Para usar dados reais, substitua `PROPERTIES`
  mantendo o formato de `Property` (ou adapte `src/lib/properties.ts`). Cada foto tem `id`, `room`
  e `alt`; o agrupamento por `room` alimenta a exploração por ambientes.
- **Fotos:** ilustrativas, do banco de imagens Pexels, entregues em WebP redimensionado
  (`photoUrl` em `src/lib/format.ts`). Não correspondem aos imóveis descritos e podem se repetir
  entre anúncios demonstrativos diferentes. Há imóveis com 5, 6, 8, 9 ou 10 fotos.
- **Localizações:** apenas cidade e região genérica, sem rua, número ou bairro reais.
- **Dados institucionais e de contato:** reunidos em fontes públicas (site atual da empresa, Guia
  Comercial de Junqueirópolis, Lista Mais e Página Amarela) e documentados em `src/data/site.ts`.
  O telefone `(18) 3841-1132` é o único canal usado nos links `tel:`.

## O que é ilustrativo

- O formulário de "Agendar visita" valida os campos, mostra um resumo e deixa explícito que
  **nada foi enviado**; não há backend, banco de dados ou envio de e-mail.
- "Compartilhar no WhatsApp" usa `wa.me/?text=…` sem número de destino: abre o WhatsApp do próprio
  visitante com a mensagem pronta. Não há integração com a imobiliária.
- Nenhum dado é armazenado (não há cookies, analytics ou persistência local).

## Performance

- Build em arquivo único, sem fontes de ícone e sem bibliotecas de UI; CSS e JS minificados.
- Imagens em WebP responsivo (`srcset`/`sizes`), `loading="lazy"` por padrão, `decoding="async"` e
  apenas a imagem principal da rota com `fetchpriority="high"`. Na rota inicial, um script inline
  no `index.html` antecipa o download da imagem do hero (mesma lista de candidatos do `srcset`);
  nas demais rotas (links compartilhados de imóvel, catálogo, imobiliária) nada é antecipado.
- Proporção fixa em todos os contêineres de imagem (sem deslocamento de layout) e
  `scrollbar-gutter: stable` para menus e diálogos não moverem a página.
- Duas famílias tipográficas (Instrument Serif só regular + Inter variável) com `display=swap`,
  `preconnect` para fontes e para o CDN de imagens.
- Sem animações de rolagem: o movimento se limita a fades curtos, zoom leve no hover e respeito a
  `prefers-reduced-motion`.

## Verificações realizadas

```bash
npx tsc --noEmit   # sem erros
npm run build      # build concluído
```

Além disso, durante o desenvolvimento foram executados (fora do repositório) testes de lógica dos
dados/filtros e um teste de fumaça em jsdom cobrindo busca, filtros, ordenação, estado vazio,
bottom sheet de filtros, exploração por ambientes, galeria em tela cheia, formulário de visita,
menu móvel, barra de ação do imóvel e rotas inválidas.

## Limitações e pendências da imobiliária

- Confirmar: telefone, endereço/CEP, horário de atendimento, WhatsApp oficial, e-mail, redes
  sociais, CRECI e dados institucionais (ano de fundação, fundador e números divulgados).
- Fornecer o logotipo oficial em vetor para substituir o símbolo redesenhado em `src/components/Logo.tsx`.
- Enviar fotos e dados reais dos imóveis (a base atual é fictícia e precisa ser substituída). As
  fotos atuais são ilustrativas e algumas se repetem entre anúncios demonstrativos.
- Pré-visualização de links no WhatsApp: com roteamento por hash e arquivo único, o crawler lê
  apenas o HTML base. Previews por imóvel exigem HTML pré-renderizado por rota e URLs limpas em
  um servidor com fallback para `index.html`.
- Formulário de visita real, armazenamento de contatos, painel administrativo e integrações
  (WhatsApp Business, e-mail, portais imobiliários) estão fora do escopo desta etapa.
- Tour virtual/360°, planta baixa e vídeos dependem de material próprio da imobiliária; a
  exploração atual é fotográfica, por ambientes.
