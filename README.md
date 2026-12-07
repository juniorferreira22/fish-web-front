# Massas para pesca — Guariba-SP

Landing page de apresentação e pedidos pelo WhatsApp para um projeto local de venda de massas para pesca. Como o cliente ainda não definiu um nome, o site usa “Massas para pesca” como identificação provisória, sem inventar uma marca.

## Orçamentos

- Catálogo, preços ilustrativos por 500 g e número de WhatsApp estão centralizados em `src/config.ts`.
- O cliente seleciona a massa e uma quantidade entre 500 g e 25 kg, ou informa outro peso em kg.
- A página calcula uma estimativa proporcional ao preço por 500 g e monta uma mensagem de consulta de disponibilidade no formato `wa.me`.
- Os preços exibidos são fictícios e devem ser substituídos pelos valores confirmados pelo cliente antes da publicação.

## Arquitetura

- `src/main.ts`: conteúdo da landing page, catálogo, cálculo de estimativa e geração do link de pedido.
- `src/scene.ts`: cena Three.js subaquática e carregamento dos modelos de peixes.
- `src/config.ts`: dados do negócio, contato, produtos, quantidades e limites de renderização.
- `src/style.css`: tipografia Manrope, identidade visual e layout responsivo.
- `public/assets/world-fish/`: modelos de peixe CC0.
- `docs/ASSET-CREDITS.md`: origem e licenças dos assets.

## Desenvolvimento

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

O telefone para atendimento, catálogo e preços podem ser alterados em `src/config.ts`.
