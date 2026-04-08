# [Nome do Workflow]
> Workflow cross-área | [Recorrente / One-time] | [Frequência ou contexto de ativação]

---

## Identificação

| Campo | Valor |
|-------|-------|
| **ID** | WF-[ÁREA]-[00] |
| **Nome** | [Nome completo do workflow] |
| **Tipo** | [Recorrente / One-time] |
| **Dono** | @[agente-responsável] |
| **Áreas envolvidas** | @[agente1], @[agente2], @[agente3] |
| **Duração estimada** | [X dias / X semanas] |
| **Recorrência** | [Frequência, se recorrente — ex: "Primeiro dia útil do mês"] |

---

## Quando Usar

- [Gatilho 1 — ex: início de cada trimestre]
- [Gatilho 2 — ex: quando uma decisão envolve 3+ áreas]
- [Gatilho 3 — ex: ao lançar novo produto ou feature major]
- [Gatilho 4 — ex: quando métrica crítica sai do intervalo aceitável]

**Não usar quando:**
- [Exceção 1 — ex: para decisões que envolvem apenas 1 área]
- [Exceção 2 — ex: se já foi executado há menos de X dias sem mudança material]

---

## Pré-requisitos

- [Dado/recurso necessário 1 — ex: dados do mês fechado disponíveis]
- [Dado/recurso necessário 2 — ex: todos os agentes envolvidos com contexto atualizado]
- [Dado/recurso necessário 3 — ex: decisão de go/no-go aprovada]

---

## Fases do Workflow

### Fase 1: [Nome da Fase]
**Agente:** @[agente].[sub-agente]
**Duração estimada:** [X dias]

**Tarefas referenciadas:**
- `[área]/tasks/[nome-da-task].md`
- `[área]/tasks/[nome-da-task].md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| [Ferramenta] | [Ação] | [READ / READ+WRITE] |

**Procedimento:**
1. [Passo 1 com detalhes suficientes para execução]
2. [Passo 2]
3. [Passo 3]

**Output esperado:**
- [Entregável 1 da fase]
- [Entregável 2 da fase]

**Critério de avanço para próxima fase:** [O que precisa estar pronto/aprovado]

---

### Fase 2: [Nome da Fase]
**Agente:** @[agente].[sub-agente]
**Duração estimada:** [X dias]

**Tarefas referenciadas:**
- `[área]/tasks/[nome-da-task].md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| [Ferramenta] | [Ação] | [READ / READ+WRITE] |

**Procedimento:**
1. [Passo 1]
2. [Passo 2]
3. [Passo 3]

**Output esperado:**
- [Entregável 1 da fase]
- [Entregável 2 da fase]

**Critério de avanço:** [O que precisa estar pronto]

---

### Fase 3: [Nome da Fase]
**Agente:** @[agente].[sub-agente]
**Duração estimada:** [X dias]

**Procedimento:**
1. [Passo 1]
2. [Passo 2]

**Output esperado:**
- [Entregável da fase]

---

### Fase N: Síntese / Go-Live / Fechamento
**Agente:** @[agente-orquestrador]
**Duração estimada:** [X horas]

**Procedimento:**
1. Consolidar outputs de todas as fases anteriores
2. Verificar critérios de sucesso do workflow
3. Identificar próximos passos e owners
4. Gerar session log em `state/sessions/YYYY-MM-DD-[tema].md`
5. Atualizar `state/current-state.md` se houve mudanças materiais
6. Criar decision log em `decisions/` se decisão foi tomada

**Output esperado:**
- Sumário executivo do workflow
- Lista de ações com owner e prazo
- Arquivos de estado atualizados

---

## Critérios de Sucesso do Workflow

| Critério | Meta |
|---------|------|
| [Critério 1 — ex: todas as fases concluídas] | [Meta — ex: 100%] |
| [Critério 2 — ex: outputs documentados] | [Meta] |
| [Critério 3 — ex: ações definidas com owner] | [Meta — ex: 100% das ações] |
| [Critério 4 — ex: métrica-alvo atingida] | [Meta numérica] |

---

## Métricas do Workflow

| Métrica | Como medir | Frequência |
|---------|-----------|-----------|
| [Métrica 1 — ex: tempo total de execução] | [Como — ex: timestamp início e fim] | [Quando medir] |
| [Métrica 2 — ex: qualidade dos outputs] | [Como] | [Quando] |
| [Métrica 3 — ex: ações concluídas no prazo] | [Como] | [Revisão na sessão seguinte] |

---

## Escalações

| Situação | Escalação |
|---------|-----------|
| [Situação 1 — ex: conflito entre áreas] | @orquestrador |
| [Situação 2 — ex: decisão Type 1] | @orquestrador + Advisory Board |
| [Situação 3 — ex: falta de dados críticos] | Owner da área responsável pelo dado |

---

## Histórico de Versões

| Versão | Data | Alteração |
|--------|------|----------|
| v1.0 | [data] | Criação inicial |
