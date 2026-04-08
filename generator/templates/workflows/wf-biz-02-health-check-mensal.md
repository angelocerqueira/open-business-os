# WF-BIZ-02: Health Check Mensal
> Workflow cross-área | Recorrente | Executado no primeiro dia útil de cada mês

---

## Identificação

| Campo | Valor |
|-------|-------|
| **ID** | WF-BIZ-02 |
| **Nome** | Health Check Mensal |
| **Tipo** | Recorrente (mensal) |
| **Dono** | @orquestrador |
| **Áreas envolvidas** | @financeiro, @comercial, @produto, @gestao, @customer-success, @orquestrador |
| **Duração estimada** | 3–4 horas (assíncrono) |
| **Recorrência** | Primeiro dia útil do mês |

---

## Quando Usar

- Revisão mensal obrigatória de saúde do negócio
- Antes de tomar decisões de investimento ou corte de custo
- Quando uma métrica crítica (churn, MRR, burn) divergir mais de 20% da meta
- Preparação para apresentação a investidores ou parceiros

---

## Pré-requisitos

- Dados do mês fechado disponíveis no CRM e nas ferramentas financeiras
- Relatório de uso do produto exportado (pelo menos pageviews/features ativas por cliente)
- NPS do mês anterior coletado (mínimo 5 respostas)

---

## Fases do Workflow

### Fase 1: Métricas Financeiras
**Agente:** @financeiro
**Duração estimada:** 45 minutos

**Tarefas referenciadas:**
- `financeiro/tasks/mrr-analysis.md`
- `financeiro/tasks/unit-economics-review.md`
- `financeiro/tasks/burn-runway-update.md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| Clint CRM | Consultar deals fechados/perdidos no mês | READ |

**Procedimento:**
1. Calcular variação de MRR:
   - New MRR (novos clientes × ticket)
   - Expansion MRR (upgrades de plano ou add-ons)
   - Churned MRR (clientes cancelados × ticket)
   - Net New MRR = New + Expansion − Churned
2. Atualizar métricas de unit economics:
   - CAC por canal (calcular gasto do mês / nº de fechamentos por canal)
   - LTV/CAC atualizado
   - Payback period atual
3. Atualizar burn e runway:
   - Burn líquido = custos do mês − MRR
   - Runway = caixa atual / burn médio últimos 3 meses
4. Registrar variações vs. mês anterior e vs. meta Q2

**Output esperado:**

| Métrica | Meta Q2 | Mês Atual | Variação |
|---------|---------|-----------|---------|
| MRR | [meta] | [valor] | [%] |
| Net New MRR | +R$2.000/mês | [valor] | [%] |
| Churn mensal | <5% | [valor] | [pp] |
| CAC blended | <R$2.500 | [valor] | [%] |
| LTV/CAC | >10x | [valor] | — |
| Burn líquido | Reduzindo | [valor] | [%] |
| Runway | >6 meses | [meses] | — |

---

### Fase 2: Pipeline Comercial
**Agente:** @comercial
**Duração estimada:** 30 minutos

**Tarefas referenciadas:**
- `comercial/tasks/pipeline-review.md`
- `comercial/tasks/funil-conversão.md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| Clint CRM | Listar deals por estágio | READ |
| Clint CRM | Consultar deals perdidos do mês | READ |

**Procedimento:**
1. Mapear pipeline por estágio:
   - Total de leads no topo do funil
   - Em qualificação
   - Demo agendada / realizada
   - Proposta enviada
   - Em piloto / trial
   - Fechados (ganho / perda)
2. Calcular taxas de conversão etapa a etapa
3. Calcular velocidade do pipeline (deals fechados / leads qualificados no mês)
4. Analisar motivos de perda do mês (top 3)
5. Projetar fechamentos para o mês seguinte (pipeline × taxa histórica de conversão)

**Output esperado:**

| Estágio | Volume | Conversão etapa |
|---------|--------|----------------|
| Leads qualificados | [n] | — |
| Demo realizada | [n] | [%] |
| Proposta enviada | [n] | [%] |
| Em piloto | [n] | [%] |
| Fechados (ganho) | [n] | [%] |
| Fechados (perda) | [n] | — |

- Top 3 motivos de perda do mês
- Projeção de fechamentos mês seguinte: [n] restaurantes

---

### Fase 3: Produto e Engajamento
**Agente:** @produto
**Duração estimada:** 30 minutos

**Tarefas referenciadas:**
- `produto/tasks/feature-usage-review.md`
- `produto/tasks/nps-analysis.md`
- `produto/tasks/roadmap-progress.md`

**Procedimento:**
1. Analisar uso por módulo (% de clientes ativos que usaram cada módulo no mês):
   - Cardápio Digital
   - Controle de Estoque
   - Integração Delivery
   - Gestão de Fornecedores
   - {{produto_secundario}} (se ativo)
2. Identificar clientes com engajamento baixo (risco de churn — alertar @customer-success)
3. Atualizar NPS do mês:
   - Score geral
   - Top 3 elogios (Promotores)
   - Top 3 críticas (Detratores)
4. Atualizar status do roadmap:
   - O que foi entregue no mês
   - O que está em atraso e por quê
   - Previsão revisada dos próximos 30 dias

**Output esperado:**
- Mapa de uso por módulo (% ativação)
- Lista de clientes com risco de churn (engajamento <40% nos últimos 14 dias)
- NPS atual e variação vs. mês anterior
- Status do roadmap: verde / amarelo / vermelho por item

---

### Fase 4: Operações e Processos
**Agente:** @gestao
**Duração estimada:** 20 minutos

**Tarefas referenciadas:**
- `gestao/tasks/ops-efficiency-review.md`
- `gestao/tasks/automation-coverage.md`

**Procedimento:**
1. Revisar processos críticos executados no mês:
   - Onboarding: quantos clientes, tempo médio, incidentes
   - Suporte: volume de tickets, tempo médio de resolução, tickets recorrentes
   - Operações internas: tarefas atrasadas, processos quebrados
2. Medir cobertura de automação:
   - Processos manuais que deveriam ser automatizados
   - Automações implementadas no mês
3. Identificar gargalos operacionais do mês

**Output esperado:**
- Tempo médio de onboarding (meta: ≤2 dias)
- Volume e tipo de tickets de suporte
- Top 3 gargalos operacionais
- Cobertura de automação: [n] processos automáticos / [n] total

---

### Fase 5: Customer Success
**Agente:** @customer-success
**Duração estimada:** 20 minutos

**Tarefas referenciadas:**
- `customer-success/tasks/heart-diagnostic.md`
- `customer-success/tasks/churn-analysis.md`
- `customer-success/tasks/expansion-opportunities.md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| Clint CRM | Consultar clientes ativos e status | READ |

**Procedimento:**
1. Atualizar health scores de todos os clientes ativos (framework HEART)
2. Categorizar clientes:
   - Verde (saudável): engajamento alto, pagamento em dia, NPS ativo
   - Amarelo (atenção): engajamento caindo, ticket de suporte recente, NPS passivo
   - Vermelho (risco): sem login nos últimos 14 dias, inadimplente, NPS detrator
3. Mapear oportunidades de expansão:
   - Clientes no Starter que usam funcionalidades do Pro
   - Clientes individuais com crescimento visível (oportunidade Multi-Unidade)
   - Candidatos para {{produto_secundario}} add-on
4. Registrar churn do mês: quantos, por quê, era evitável?

**Output esperado:**
- Distribuição de health: [n] verde / [n] amarelo / [n] vermelho
- Plano de ação para clientes vermelhos (1 ação por cliente)
- Oportunidades de expansão identificadas: [n] e valor potencial
- Análise de churn: evitável vs. inevitável

---

### Fase 6: Síntese Executiva
**Agente:** @orquestrador
**Duração estimada:** 30 minutos

**Procedimento:**
1. Consolidar outputs das 5 fases anteriores
2. Identificar os top 3 alertas do mês (o que está fora do trilho)
3. Definir as top 3 prioridades para o mês seguinte
4. Identificar conflitos entre áreas (ex: @produto quer atrasar feature que @comercial prometeu a cliente)
5. Atualizar `state/current-state.md` com dados do mês

**Output — Sumário Executivo Mensal:**

```
HEALTH CHECK — [MÊS/ANO]
Última atualização: [data]

SEMÁFORO GERAL: 🟢 / 🟡 / 🔴

MÉTRICAS-CHAVE:
  MRR: R$[X] ([+/-]% vs. mês anterior)
  Churn: [X]% (meta: <5%)
  Pipeline: [n] leads, [n] em negociação
  Runway: [n] meses
  NPS: [X]

TOP 3 ALERTAS:
  1. [Alerta] — Área: [X] — Ação: [Y]
  2. [Alerta] — Área: [X] — Ação: [Y]
  3. [Alerta] — Área: [X] — Ação: [Y]

TOP 3 PRIORIDADES DO MÊS:
  P0: [Ação] — Owner: [área] — Prazo: [data]
  P1: [Ação] — Owner: [área] — Prazo: [data]
  P2: [Ação] — Owner: [área] — Prazo: [data]

CHECKPOINT: [data do próximo health check]
```

---

## Critérios de Sucesso do Workflow

| Critério | Meta |
|---------|------|
| Todas as 6 fases concluídas | 100% |
| Sumário executivo gerado e arquivado | 100% |
| `state/current-state.md` atualizado | 100% |
| Ações para o mês seguinte definidas com owner e prazo | 100% |
| Clientes vermelhos com plano de ação | 100% |

---

## Notas Contextuais — {{empresa}}

- **Churn 8% é o alarme principal:** Qualquer mês com churn >8% dispara revisão imediata de CS e produto, não só a revisão mensal.
- **Piloto Cantina do Sul:** Acompanhar separadamente como indicador leading de expansão enterprise.
- **{{produto_secundario}}:** Monitorar adoção no beta como proxy para precificação do GA.
- **Runway 8 meses:** Com burn de R$17k/mês, o health check é também uma reunião de sobrevivência. O momento de acionar financiamento externo é quando o runway cair para 4 meses.
- **Geração do session log:** Ao finalizar este workflow, gerar `state/sessions/YYYY-MM-DD-health-check-mensal.md` usando `templates/session-log-template.md`.
