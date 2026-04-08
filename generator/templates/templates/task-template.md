# [Nome da Task]
> Área: [área] | Agente: @[agente] | Tipo: [Diagnóstico / Análise / Execução / Decisão]

---

## Objetivo

[Descreva em 1–2 frases o que esta task produz e qual decisão ou ação ela habilita.]

Exemplo: "Avaliar a saúde financeira atual da empresa para identificar os top 3 riscos e recomendar ações prioritárias nas próximas 4 semanas."

---

## Quando Usar

Execute esta task quando:
1. [Situação 1 — ex: início de cada mês para revisão periódica]
2. [Situação 2 — ex: antes de uma reunião de planejamento trimestral]
3. [Situação 3 — ex: quando uma métrica crítica desvia mais de X% da meta]
4. [Situação 4 — ex: ao receber solicitação de [papel/stakeholder]]
5. [Situação 5 — ex: como parte do workflow [WF-ID]]

**Não execute quando:**
- [Situação onde não faz sentido usar — ex: se os dados do mês ainda não estão fechados]
- [Outra situação — ex: se já foi executada nos últimos 7 dias sem mudança material]

---

## Agente Responsável

**Agente principal:** @[agente].[sub-agente]

**Sub-agentes envolvidos (se aplicável):**
- @[agente2] — para [componente específico]
- @[agente3] — para [componente específico]

**Escalação:** Se o resultado da task exigir decisão cross-área, acionar @orquestrador.

---

## Inputs Necessários

Antes de iniciar, confirme que os seguintes dados estão disponíveis:

| Input | Fonte | Obrigatório? |
|-------|-------|-------------|
| [Dado 1 — ex: MRR do mês] | [Fonte — ex: CRM / planilha / contexto] | Sim |
| [Dado 2 — ex: churn do período] | [Fonte] | Sim |
| [Dado 3 — ex: pipeline atual] | [Fonte] | Não (usar estimativa se indisponível) |
| [Dado 4] | [Fonte] | [Sim/Não] |

**Se inputs obrigatórios estiverem indisponíveis:** Informar ao usuário e aguardar. Não executar a task com dados críticos faltando.

---

## Ferramentas MCP

| Ferramenta | Ação | Permissão necessária |
|-----------|------|---------------------|
| [Ferramenta 1 — ex: Clint CRM] | [Ação — ex: listar deals ativos] | [READ / READ+WRITE] |
| [Ferramenta 2 — ex: Google Drive] | [Ação — ex: buscar relatório financeiro] | [READ] |
| [Ferramenta 3] | [Ação] | [Permissão] |

**Nota de segurança:** Confirme com o usuário antes de executar qualquer operação de WRITE. Nunca deletar dados.

---

## Procedimento

### Passo 1: [Nome do Passo — ex: Coleta de Dados]

**Objetivo do passo:** [O que este passo entrega]

**Ações:**
1. [Ação específica com ferramenta ou análise]
   - Guia: [Pergunta orientadora — ex: "Qual foi o MRR de cada mês nos últimos 3 meses?"]
2. [Ação específica]
   - Guia: [Pergunta orientadora]
3. [Ação específica]

**Output do passo:** [O que deve estar pronto ao final — ex: tabela com MRR por mês]

---

### Passo 2: [Nome do Passo — ex: Análise]

**Objetivo do passo:** [O que este passo entrega]

**Ações:**
1. [Ação analítica]
   - Guia: [Pergunta orientadora — ex: "A tendência é crescimento ou declínio? Por quê?"]
2. [Ação analítica]
   - Guia: [Pergunta orientadora]
3. [Ação analítica]
   - Limite de confiança: 🟢 Se dados completos / 🟡 Se dados parciais / 🔴 Se dados ausentes

**Output do passo:** [O que deve estar pronto ao final]

---

### Passo 3: [Nome do Passo — ex: Diagnóstico]

**Objetivo do passo:** [O que este passo entrega]

**Ações:**
1. [Ação de síntese]
   - Guia: [Pergunta orientadora — ex: "Quais são os top 3 problemas identificados?"]
2. [Ação de síntese]
3. Classificar cada problema por severidade: 🔴 Crítico / 🟡 Atenção / 🟢 Monitorar

**Output do passo:** [O que deve estar pronto ao final]

---

### Passo 4: [Nome do Passo — ex: Recomendações e Próximos Passos]

**Objetivo do passo:** [O que este passo entrega]

**Ações:**
1. [Ação de recomendação]
   - Guia: "Para cada problema identificado: qual é a ação de menor esforço com maior impacto?"
2. Classificar recomendações por horizonte temporal:
   - Curto prazo (0–30 dias): [ação imediata]
   - Médio prazo (1–3 meses): [ação estrutural]
   - Longo prazo (3–12 meses): [ação estratégica]
3. Identificar owner e prazo para cada ação

**Output do passo:** [O que deve estar pronto ao final]

---

## Outputs Esperados

### Output Principal: [Nome do Entregável]

| Campo | Conteúdo |
|-------|---------|
| [Campo 1 — ex: Status geral] | [Valor ou descrição esperada] |
| [Campo 2 — ex: Top 3 problemas] | [Valor ou descrição esperada] |
| [Campo 3 — ex: Recomendações] | [Valor ou descrição esperada] |
| [Campo 4 — ex: Próximos passos] | [Valor ou descrição esperada] |

### Tabelas de Suporte (quando aplicável)

**Tabela 1: [Nome]**
| Coluna A | Coluna B | Coluna C |
|---------|---------|---------|
| [dado] | [dado] | [dado] |

**Tabela 2: [Nome]**
| Coluna A | Coluna B | Coluna C |
|---------|---------|---------|
| [dado] | [dado] | [dado] |

---

## Checklist de Validação

Execute este checklist antes de entregar o output ao usuário:

- [ ] Todos os inputs obrigatórios foram coletados e verificados
- [ ] Nenhuma métrica foi inventada — dados indisponíveis marcados como "dado não disponível"
- [ ] Análise cobre o período/escopo definido no objetivo da task
- [ ] Diagnóstico tem pelo menos 1 item positivo e 1 ponto de atenção (não apenas relatório de problemas)
- [ ] Recomendações são acionáveis (têm verbo, owner e prazo)
- [ ] Nível de confiança está marcado para cada recomendação (🟢/🟡/🔴)
- [ ] Escalações necessárias foram identificadas e sinalizadas
- [ ] Output está em formato padrão: Diagnóstico → Recomendação → Próximos Passos → Riscos

**Se qualquer item falhar:** Corrigir antes de apresentar o resultado.

---

## Escalações

| Situação | Escalação |
|---------|-----------|
| [Situação que requer outro agente — ex: decisão envolve 2+ áreas] | @orquestrador |
| [Situação que requer aprovação — ex: decisão Type 1 irreversível] | @orquestrador + Advisory Board |
| [Situação operacional — ex: processo quebrado identificado] | @gestao |
| [Situação de produto — ex: feedback de clientes sobre funcionalidade] | @produto |

---

## Exemplo de Uso

**Cenário:** [Descrever um cenário real de uso desta task]

**Inputs fornecidos:**
- [Input 1]: [valor exemplo]
- [Input 2]: [valor exemplo]

**Output gerado (resumo):**
- Diagnóstico: [exemplo de diagnóstico]
- Recomendação principal: [exemplo de recomendação]
- Próximo passo: [exemplo de ação com owner e prazo]

---

## Histórico de Versões

| Versão | Data | Alteração |
|--------|------|----------|
| v1.0 | [data] | Criação inicial |
