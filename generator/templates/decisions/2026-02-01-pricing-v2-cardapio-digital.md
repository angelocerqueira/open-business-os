# Decisão: Pricing v2 — Aumento de Ticket para R$1.500 com Módulo de Fornecedores
> Data: 2026-02-01
> Responsável: {{cofundador}} (CEO) + {{fundador}} (CTO)
> Status: **Implementada**

---

## Tipo de Decisão

**Type 2 — Reversível**

O preço pode ser ajustado novamente. Clientes existentes têm política de grandfathering por 3 meses, então o impacto de reversão seria limitado. A decisão é ajustável com base em dados de conversão.

---

## Contexto

Em fevereiro/2026, ao preparar o lançamento comercial da plataforma {{produto_principal}}, a equipe revisou a estrutura de preços. O ticket inicial de R$1.000/mês foi definido na fase de validação para facilitar conversões, mas os dados de unit economics revelaram que a margem era insuficiente para o modelo funcionar.

**Problema:** Com ticket médio de R$1.000 e custo de aquisição de R$2.800, o payback period era de 2,8 meses — matematicamente viável, mas deixava pouca margem para suporte e churn. Com churn de 8%, o LTV era de apenas R$12.500 (LTV/CAC de 4,5x), insuficiente para escalar com confiança.

**Oportunidade identificada:** Feature mais solicitada pelos prospects e clientes em fase de beta era o módulo de Gestão de Fornecedores (cotação e pedido de reposição direto pela plataforma). Esse módulo estava em desenvolvimento mas não estava sendo cobrado separadamente. Incluí-lo justificaria um aumento de preço.

**Contexto adicional:**
- Concorrente mais próximo em funcionalidade (Orca ERP): cobra R$800–R${{ticket_medio}}/mês mas com UX complexa e onboarding longo
- Saipos e Goomer: R$300–R$600/mês mas sem módulo de fornecedores
- Margem a R$1.000: insuficiente para manter o ritmo de suporte com time atual
- Feedback de 7/{{num_clientes}} clientes ativos em janeiro: "módulo de fornecedores é o que mais uso"

---

## Opções Avaliadas

### Opção A: Manter R$1.000/mês
**Descrição:** Manter o preço atual, focar em volume de clientes para compensar.

**Prós:**
- Menor atrito de venda (preço mais acessível)
- Clientes atuais não sentem impacto
- Velocidade de aquisição maior no curto prazo

**Contras:**
- LTV/CAC de 4,5x — baixo para escala. Para R$10M ARR seria necessário >8.000 clientes (impraticável com time atual)
- Break-even exige ~35 clientes a R$1.000 (vs. ~23 a R$1.500) — atrasa o ponto de equilíbrio em ~6 meses
- Margem por cliente não cobre custo de suporte se churn continuar em 8%
- Posiciona a empresa no segmento de baixo custo (dificulta venda para redes)

**Por que não:** Economicamente inviável no médio prazo. Modelo não fecha no runway atual.

---

### Opção B: Aumentar para R${{ticket_medio}}/mês com módulo de fornecedores (escolhida)
**Descrição:** Reposicionar o produto como plataforma completa ({{produto_principal}}), incluindo módulo de fornecedores, ao preço de R${{ticket_medio}}/mês.

**Prós:**
- LTV/CAC salta de 4,5x para 9,6x — saudável para escala
- Break-even cai de ~35 para ~23 clientes — 6 meses mais rápido
- Módulo de fornecedores é o mais solicitado — justifica o aumento para novos clientes
- Posicionamento mais claro vs. Saipos/Goomer (funcionalidade) e Orca (simplicidade)
- Preço ainda 25–50% abaixo do Orca com proposta de valor superior em UX

**Contras:**
- Objeção de preço aumenta (de R$1.000 para R$1.500 é +50%)
- 3 clientes existentes podem contestar o aumento (política de grandfathering necessária)
- Reduz volume de leads qualificados de preço (segmento "mais barato que Saipos")

**Riscos gerenciáveis:** Grandfathering de 3 meses para clientes atuais e script de ROI para objeção de preço.

---

### Opção C: Aumentar para R$2.000/mês com features premium
**Descrição:** Criar plano premium com features adicionais (relatórios avançados, suporte prioritário) ao preço de R$2.000/mês.

**Prós:**
- LTV/CAC de 14,3x — excelente
- Posicionamento premium, maior margem por cliente
- Atrai perfil de cliente mais qualificado

**Contras:**
- Salto de 100% de preço sem produto comprovado — risco alto de objeção
- Features adicionais prometidas ainda não existem (timeline incerto)
- Pode paralisar vendas enquanto build acontece
- Ciclo de vendas mais longo (mais tomadores de decisão envolvidos)
- Com apenas {{num_clientes}} clientes, não há prova de valor suficiente para cobrar R$2.000

**Por que não:** Prematuro. Módulo de fornecedores ainda precisa ser testado em escala. Considerar para 2027 se NPS do produto atingir >70 e houver casos de estudo consolidados.

---

## Decisão

**Aumentar ticket de R$1.000 para R${{ticket_medio}}/mês com inclusão do módulo de Gestão de Fornecedores no plano Pro e Multi-Unidade.**

**Plano Starter:** Mantém R$1.200/mês sem módulo de fornecedores (cria ancoragem e caminho de upgrade).

**Clientes existentes:** Grandfathering de 3 meses no preço atual (R$1.000). Notificação individual por Marina em fevereiro. Migração para R$1.500 a partir de 1º de maio/2026.

---

## Racional

1. **Unit economics:** A R$1.000, o modelo não fecha no prazo de runway disponível. A R$1.500, break-even cai para 23 clientes — atingível em Q3 2026.
2. **Valor entregue:** O módulo de fornecedores foi o mais citado em pesquisa informal com {{num_clientes}} clientes. 58% já usam. Incluí-lo no preço premium é justificado pelo uso real.
3. **Posicionamento:** R$1.500 posiciona a empresa claramente acima de Saipos/Goomer (parciais, mais baratos) e abaixo de Orca (completo mas complexo). É o "middle market" ideal.
4. **Retenção:** Clientes com mais módulos ativos têm menor churn (hipótese a ser validada). Mais funcionalidade no plano base aumenta engajamento e reduz churn por percepção de custo alto.

---

## Riscos Aceitos

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|---------|----------|
| Clientes existentes cancelam no reajuste | Baixo (<2 de 12) | Médio | Grandfathering de 3 meses + contato individual da CEO |
| Novos prospects rejeitam R$1.500 por preço | Médio | Médio | Script de ROI calculado ao vivo na demo |
| Concorrente lança a R$1.200 com proposta similar | Baixo | Alto | Diferencial de fornecedores + foco em onboarding de 2 dias |
| Módulo de fornecedores com bugs em escala | Baixo | Alto | QA antes de incluir no pitch; onboarding guiado incluso |

---

## Critérios de Sucesso

- Pelo menos 8 dos 10 primeiros novos clientes (pós-mudança) fechando a R$1.500 sem objeção de preço como motivo de perda
- Nenhum cliente existente cancela no período de grandfathering por motivo de preço
- LTV/CAC mantido acima de 8x após 90 dias com novo preço
- Break-even (R$35k MRR) atingido até setembro/2026

---

## Data de Revisão

**30/04/2026** — Revisar após 10 novos clientes fechados ao novo preço. Avaliar:
- Taxa de conversão caiu vs. período a R$1.000?
- Motivo de perda "preço" aumentou?
- LTV/CAC está dentro do esperado?
- Clientes existentes reagiram bem à comunicação do grandfathering?

Se taxa de conversão cair >30% e "preço" aparecer como top motivo de perda em >50% dos deals perdidos, considerar ajuste (Opção C postergada ou retorno ao R$1.200 com módulo separado).

---

## Resultado (atualizado em 2026-03-01)

Novo pricing ao ar desde 01/02/2026. Todos os 3 clientes existentes mantidos no grandfathering (nenhum cancelamento).
4 novos clientes fechados a R$1.500 em fevereiro. 1 perda por preço registrada.
MRR atual (março): R${{mrr}} (base de cálculo já no novo ticket médio).
