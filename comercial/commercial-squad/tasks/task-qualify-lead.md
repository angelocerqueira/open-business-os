# TASK: Qualificação de Lead
> ID: TASK-COM-001
> Área: Comercial
> Agente Responsável: Sales Chief → Chet Holmes (ICP scoring) + @comercial.pipeline (registro)
> Versão: 1.0

---

## OBJETIVO

Determinar se um lead tem potencial real de conversão e como deve ser priorizado no pipeline. Resultado: scorecard MEDDIC + classificação A/B/C + recomendação de próxima ação.

---

## QUANDO USAR

Use esta task em qualquer uma das seguintes situações:
1. Novo lead entra no pipeline (independente do canal)
2. Lead existente passa de 7 dias sem atividade — reavaliar antes de reativar
3. Recebeu indicação e quer saber se vale investir tempo
4. Dúvida sobre priorização (qual deal trabalhar primeiro)
5. Após evento (ABRASEL, Fispal) com múltiplos contatos novos

---

## AGENTE RESPONSÁVEL

**Principal:** Sales Chief (orquestra) → Chet Holmes (scoring ICP/Dream 100)
**Apoio:** @comercial.pipeline (atualização no CRM após qualificação)

---

## INPUTS NECESSÁRIOS

| Input | Obrigatório | Fonte |
|-------|-------------|-------|
| Nome do restaurante/rede | Sim | Lead form / indicação |
| Número de unidades | Sim | Site / Instagram / Google |
| Canal de entrada | Sim | CRM |
| Decisor identificado? (Nome + cargo) | Sim | LinkedIn / contato direto |
| Sistema atual (ou "planilha") | Recomendado | Pesquisa ou pergunta direta |
| Faturamento estimado | Recomendado | Pesquisa de mercado |
| Motivo do contato / dor relatada | Recomendado | Primeiro contato |

**Ferramenta MCP:** Se disponível, usar CRM para verificar se lead já existe na base e histórico anterior.

---

## PROCEDIMENTO

### Passo 1: Pesquisa Pré-qualificação (10 min)

Antes de qualquer contato, pesquisar:

**1.1 Presença digital**
- Instagram: ativo? Quantas unidades aparecem? Cardápio atualizado?
- iFood/Rappi: quantas unidades cadastradas? Rating médio? Reclamações de cardápio errado ou itens fora?
- Site próprio: tem? Sistema de pedidos online próprio?

**1.2 Sinal de dor visível**
- Reviews reclamando de itens indisponíveis → problema de estoque/cardápio
- Respostas lentas nas plataformas → falta de integração
- Cardápio diferente entre iFood e Instagram → inconsistência = caos operacional

**1.3 Decisor**
- LinkedIn do proprietário ou sócio-gerente
- Quantos sócios? Quem assina contratos?
- Indício de maturidade digital: o próprio dono posta sobre gestão? Usa tecnologia?

---

### Passo 2: Scoring MEDDIC (15 min)

Aplicar o framework MEDDIC adaptado para restaurantes:

| Dimensão | O que qualificar | Perguntas-guia |
|----------|-----------------|----------------|
| **M** — Metrics (Métricas) | Qual é o impacto financeiro da dor? | "Quanto você acha que perde por mês com rupturas de estoque?" / "Quantos pedidos errados você cancela por semana?" |
| **E** — Economic Buyer (Decisor financeiro) | Quem aprova o gasto? | "Quem estaria envolvido na decisão de adotar uma nova plataforma?" |
| **D** — Decision Criteria (Critérios de decisão) | Por que escolheriam (ou não) a gente? | "O que seria mais importante para você ao comparar sistemas?" |
| **D** — Decision Process (Processo de decisão) | Como a decisão acontece? | "Se você decidir avançar, qual seria o próximo passo internamente?" |
| **I** — Identify Pain (Dor identificada) | Qual é a dor real e a urgência? | "O que te faz querer resolver isso agora e não daqui a 6 meses?" |
| **C** — Champion (Defensor interno) | Quem puxa a decisão de dentro? | "Tem alguém na equipe que já pediu uma solução dessas antes?" |

**Guia de profundidade por dimensão:**
- **M (Métricas):** Se o lead não consegue estimar nenhum número de perda, a dor pode não ser urgente o suficiente.
- **E (Decisor):** Se o contato não é o decisor financeiro, mapear quem é e como chegar lá.
- **I (Dor):** Dor sem urgência = nurturing. Urgência sem budget = qualificar budget antes de investir mais tempo.

---

### Passo 3: ICP Scoring (10 min)

Aplicar a tabela de scoring do Chet Holmes:

| Critério | Peso | Pontuação (0-10) | Score Ponderado |
|----------|------|-----------------|-----------------|
| Tamanho/Ticket potencial | 25% | | |
| Maturidade digital | 25% | | |
| Capacidade orçamentária | 30% | | |
| Acesso ao decisor | 10% | | |
| Timing (urgência) | 10% | | |
| **TOTAL** | 100% | | **/100** |

**Referência:**
- 10 = Ideal/confirmado
- 7-9 = Forte indicação
- 4-6 = Parcial / precisa investigar
- 0-3 = Ausente / não se aplica

---

### Passo 4: Classificação e Próxima Ação

Com base no score total e MEDDIC, classificar:

| Classificação | Score | Perfil | Próxima Ação |
|---------------|-------|--------|--------------|
| **A — Dream** | 70-100 | ICP perfeito, dor clara, decisor acessível | Prioridade máxima. Discovery call em até 48h. Abordagem personalizada. |
| **B — Qualificado** | 50-69 | Bom fit, mas alguma dimensão incompleta | Pipeline ativo. Discovery call em até 5 dias. Identificar gap antes. |
| **C — Investigar** | 30-49 | Fit parcial, dúvida sobre dor/budget/decisor | Nurturing. 1-2 toques educativos antes de discovery. |
| **Desqualificado** | <30 | Fora do ICP ou sem orçamento real | Mover para lista de nurturing passivo. Não investir tempo de discovery agora. |

---

## OUTPUTS

### Scorecard MEDDIC (preencher por lead)

```
QUALIFICAÇÃO DE LEAD: [Nome do Restaurante/Rede]
Data: [YYYY-MM-DD]

DADOS DO LEAD:
  Unidades: [N]
  Canal de entrada: [Google Ads / Indicação / Evento / Outros]
  Decisor identificado: [Nome + Cargo] / [Não identificado]
  Sistema atual: [Nome ou "Planilha"]

MEDDIC:
  M (Impacto financeiro estimado): R$[X]/mês — [descrição da dor]
  E (Decisor financeiro): [Nome] — [confirmado / suspeito / não mapeado]
  D1 (Critérios de decisão): [o que importa para eles]
  D2 (Processo de decisão): [como decidem]
  I (Dor principal): [descrição] — Urgência: [Alta/Média/Baixa]
  C (Champion interno): [Nome] / [Não identificado]

ICP SCORE: [X]/100
  Tamanho/Ticket: [X]/25
  Maturidade Digital: [X]/25
  Capacidade Orçamentária: [X]/30
  Acesso ao Decisor: [X]/10
  Timing: [X]/10

CLASSIFICAÇÃO: [A — Dream / B — Qualificado / C — Investigar / Desqualificado]
TICKET POTENCIAL: R$[X]/mês

PRÓXIMA AÇÃO: [descrição]
DATA PRÓXIMA AÇÃO: [YYYY-MM-DD]
RESPONSÁVEL: [nome]
```

---

## CHECKLIST DE VALIDAÇÃO

Execute item por item antes de registrar o lead no CRM:

- [ ] Pesquisa básica realizada (Instagram, iFood, Google)
- [ ] Dor identificada (ao menos 1 dor específica, não genérica)
- [ ] Decisor mapeado (nome confirmado ou plano para chegar lá)
- [ ] Budget investigado (pelo menos uma estimativa de faturamento)
- [ ] Urgência avaliada (tem motivo para decidir agora?)
- [ ] Score ICP calculado com critérios ponderados
- [ ] Classificação A/B/C/Desq atribuída
- [ ] Próxima ação definida com data e responsável

---

## ESCALAÇÕES

| Situação | Escalação |
|----------|-----------|
| Lead parece grande mas acesso ao decisor bloqueado | `agents/chet-holmes.md` — estratégia de entrada Dream 100 |
| Objeção de preço já na qualificação | `@comercial.closer` — reposicionamento de valor antes de avançar |
| Lead é potencial enterprise (8+ unidades) | `⚡ ESCALAÇÃO: @orquestrador` — decisão sobre esforço enterprise |
| Sinal de churn de concorrente (migrando de outro sistema) | `⚡ ESCALAÇÃO: @customer-success` — entender motivos para ajustar pitch |

---

## EXEMPLO: Nova Safra Digital

**Cenário:** Entra lead pelo Google Ads — "Cantina Mediterrâneo", rede com 6 unidades em São Paulo.

**Pesquisa pré-qualificação:**
- Instagram: ativo com 12k seguidores, 6 unidades identificadas, cardápio diferente entre unidades
- iFood: 4 das 6 unidades cadastradas, rating 4.2, 3 reviews mencionando "item indisponível"
- Decisor: Rafael Nascimento (fundador, LinkedIn ativo, posta sobre gestão de restaurantes)

**MEDDIC:**
- M: Estima 15-20 cancelamentos/semana por itens fora de cardápio × R$35 ticket médio = ~R$2.800/mês em receita perdida
- E: Rafael Nascimento, fundador e decisor financeiro (confirmado)
- I: Inconsistência de cardápio entre unidades e plataformas — urgência média-alta (está expandindo)
- C: Gerente-geral (Fernanda) já pesquisou soluções antes

**ICP Score:**
- Tamanho/Ticket: 18/25 (6 unidades = R$7.200/mês potencial — alto)
- Maturidade Digital: 20/25 (usa iFood/Rappi, mas sem integração)
- Capacidade Orçamentária: 24/30 (6 unidades, faturamento estimado R$600k+/mês)
- Acesso ao Decisor: 10/10 (fundador identificado e acessível no LinkedIn)
- Timing: 8/10 (expandindo, tem dor visível)

**Score total: 80/100 — Classificação A (Dream)**

**Próxima ação:** Discovery call personalizada em 48h. Gancho: "Vi que vocês estão crescendo — parabéns pelos 6 pontos. Tenho um dado sobre como redes regionais no seu estágio resolvem a inconsistência de cardápio entre unidades. Vale 20 minutos?"
