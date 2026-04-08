# Decisão: Integração com iFood como Plataforma Prioritária de Delivery
> Data: 2026-01-15
> Responsável: {{fundador}} (CTO) + {{cofundador}} (CEO)
> Status: **Implementada**

---

## Tipo de Decisão

**Type 2 — Reversível**

Podemos adicionar integrações com Rappi e 99Food posteriormente sem desfazer o trabalho feito com iFood. A sequência de desenvolvimento é ajustável conforme aprendizado.

---

## Contexto

Em janeiro/2026, ao definir o roadmap de integrações de delivery para a plataforma {{produto_principal}}, a equipe precisou decidir com qual plataforma integrar primeiro. Integrar com todas simultaneamente exigiria ~6 semanas de desenvolvimento (2 semanas por plataforma), comprometendo o prazo de lançamento planejado para fevereiro.

Com um time de 2 desenvolvedores e prazo apertado, a decisão foi forçada: priorizar uma plataforma e lançar, incorporando as demais no roadmap.

**Dados disponíveis:**
- iFood: ~80% de market share no delivery de restaurantes no Brasil (fontes abertas, jan/2026)
- Rappi: ~12% de market share, mais forte em bares e delivery premium
- 99Food: ~8% de market share, crescimento acelerado em São Paulo
- 3 de 4 prospects consultados informalmente usavam iFood como canal principal
- API do iFood: documentação mais completa e estável entre as três plataformas

---

## Opções Avaliadas

### Opção A: iFood primeiro (escolhida)
**Descrição:** Integrar apenas com iFood no lançamento. Rappi e 99Food no roadmap pós-lançamento.

**Prós:**
- Maior base de restaurantes usuários (80% do mercado)
- API mais estável e documentada (menor risco de bugs)
- Demonstrável para 80% dos prospects sem precisar mencionar "ainda sem Rappi"
- Lançamento em 2 semanas (vs. 6 semanas para todas)
- Gera receita mais rápido

**Contras:**
- Clientes que dependem principalmente de Rappi precisam esperar
- Objeção comercial: "e o Rappi?" — estimativa de 20% dos prospects afetados
- Rappi pode integrar com concorrente e dificultar negociação futura de API

---

### Opção B: Rappi primeiro
**Descrição:** Integrar com Rappi primeiro por ser mais premium e ter menor concorrência de soluções integradas.

**Prós:**
- Diferencial competitivo (menos concorrentes com Rappi integrado)
- Perfil de clientes Rappi tende a ter ticket médio maior

**Contras:**
- Abrange apenas ~12% do mercado imediatamente
- 80% dos prospects usam principalmente iFood — seria lançar ignorando a maioria
- API do Rappi com documentação menos estável na época (jan/2026)

**Por que não:** Concentração de mercado do iFood torna essa abordagem comercialmente ineficiente no curto prazo.

---

### Opção C: Todas as plataformas simultaneamente
**Descrição:** Integrar iFood + Rappi + 99Food antes do lançamento.

**Prós:**
- Cobertura completa do mercado desde o dia 1
- Elimina objeção comercial sobre plataformas

**Contras:**
- ~6 semanas de desenvolvimento adicional (atrasa lançamento de fevereiro para março/abril)
- Risco de bugs em 3 integrações simultâneas no lançamento
- Receita zero por mais 4 semanas com burn de R$35k/mês = ~R$70k a mais de runway consumido
- Com time de 2 devs, qualquer imprevisto em uma API bloqueia as outras

**Por que não:** Custo de oportunidade alto e risco operacional elevado para uma startup em fase inicial.

---

## Decisão

**Integrar com iFood primeiro, como plataforma única no lançamento.**

Rappi: roadmap Q1 2026.
99Food: roadmap Q2 2026 (integração concluída prevista para maio/2026).

---

## Racional

1. **Cobertura de mercado:** 80% do mercado com uma integração é suficiente para validar o produto e gerar receita. Perfeito é inimigo do bom no estágio atual.
2. **Velocidade de receita:** Cada semana de atraso no lançamento custa ~R$8.750 de runway (R$35k/4 semanas). Integrar apenas iFood economiza ~4 semanas e ~R$35k.
3. **Estabilidade técnica:** API do iFood é a mais madura. Lançar com a API mais confiável reduz risco de incidente no primeiro mês.
4. **Sequência de valor:** Rappi é relativamente fácil de adicionar após iFood (estrutura de código já criada). Adicionar Rappi em Q1 é viável sem retrabalho.

---

## Riscos Aceitos

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|---------|----------|
| Perder prospect que usa só Rappi | Médio (~20% prospects) | Médio | Script de objeção: "Rappi disponível em março/2026" |
| Dependência estrutural do iFood (plataforma pode mudar API) | Baixo | Alto | Construir abstração de integração para facilitar troca |
| Comissão do iFood aumentar (squeeze de margem do restaurante) | Médio | Médio | Não é nossa margem diretamente; monitorar feedback de clientes |
| Rappi integrar com concorrente nesse período | Baixo | Baixo | Aceleramos integração se necessário |

---

## Critérios de Sucesso

- Integração iFood ao ar e estável em produção até 28/02/2026
- Pelo menos 8 dos 12 primeiros clientes utilizando a integração ativamente em 30 dias
- Zero incidentes P0 relacionados à integração iFood nos primeiros 30 dias
- Rappi integrado e ao ar até 31/03/2026 (conforme roadmap Q1)

---

## Data de Revisão

**30/04/2026** — Avaliar se a sequência foi correta e se devemos acelerar o 99Food (previsto para maio) com base em:
- Quantidade de prospects perdidos por falta de Rappi/99Food
- Feedbacks de clientes ativos sobre uso das integrações
- Status técnico do 99Food no roadmap

---

## Resultado (atualizado em 2026-03-01)

Integração iFood lançada em fevereiro/2026. Estável em produção. 10 dos {{num_clientes}} clientes utilizando ativamente.
3 prospects perdidos mencionaram Rappi como objeção — dentro do esperado.
Rappi integração iniciada em março/2026.
