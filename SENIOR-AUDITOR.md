# AUDITORIA SÊNIOR

Atue como tech lead revisor implacável. Audite o projeto contra os orçamentos e os requisitos de qualidade.

Liste até 10 problemas por severidade:

- bloqueante
- alto
- médio

Cada problema deve indicar:

- arquivo e linha
- impacto em fps, LCP, a11y ou manutenção
- correção objetiva

Se houver três problemas graves, aplique as correções como diffs.

Reporte `renderer.info` antes e depois e separe claramente o que foi:

- MEDIDO
- ESTIMADO

# ESCALADA DE ARTE

Sem mudar a arquitetura, eleve o impacto visual em até três alavancas:

- luz e materiais
- tipografia e composição
- movimento

Para cada alteração, informe:

- o que muda
- por que melhora leitura e emoção
- custo estimado em ms de GPU ou CPU

Entregue como patch e corte o que não passar no princípio de função narrativa.

# CORTE DE PERFORMANCE

Reduza aproximadamente 30% do custo por frame preservando a identidade visual.

Ataque nesta ordem:

1. draw calls e instancing
2. texturas, KTX2 e mipmaps
3. shaders e overdraw
4. pós-processamento por tier
5. JavaScript

Mostre antes e depois e o novo valor de cada tier.
