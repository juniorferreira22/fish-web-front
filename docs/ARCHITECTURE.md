# Arquitetura

```mermaid
flowchart LR
  DOM[Catálogo e formulário] --> Order[produto e quantidade]
  Config[Dados do negócio e preços] --> Order
  Order --> WhatsApp[Link wa.me personalizado]
  DOM --> Scroll[progresso de scroll]
  Scroll --> Scene[Cena Three.js lazy]
```

O site é uma landing page de atendimento local em Guariba-SP. O catálogo e os preços ilustrativos ficam em `src/config.ts`; a quantidade selecionada calcula uma estimativa pelo valor de 500 g e compõe a mensagem do WhatsApp. O canvas da cena subaquática é único, reage ao progresso de scroll e descarrega seus recursos no método `dispose`.
