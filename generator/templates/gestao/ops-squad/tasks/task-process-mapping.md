# Task: Mapeamento de Processo End-to-End

## Objetivo
Documentar um processo de negócio do início ao fim — estado atual (AS-IS), identificar gargalos e riscos operacionais, e propor estado futuro (TO-BE) com automações e melhorias. O output é o SOP base do processo e o insumo para qualquer sprint de automação.

## Quando Usar
- Processo crítico dependente de 1 pessoa (key person risk)
- Antes de automatizar (automação exige processo documentado)
- Quando um processo demora mais do que deveria sem causa clara
- Na preparação para contratar — novo colaborador precisa de referência
- Quando o processo mudou mas ninguém atualizou a documentação

## Agente Responsável
**Principal:** ops-strategist — Conduz o mapeamento e valida o output
**Suporte:** tiago-forte — Organização do SOP na base de conhecimento (PARA)

## Inputs Necessários
- Nome do processo a mapear
- Quem executa hoje (dono do processo)
- Frequência de execução (diária, semanal, por evento)
- Ferramentas envolvidas
- Reclamações ou pontos de dor conhecidos
- Qual é o trigger (o que inicia o processo) e qual é o output esperado

## Ferramentas MCP
| Ferramenta | Uso na Task |
|------------|-------------|
| Google Drive | Publicar o SOP mapeado na estrutura PARA |
| Web Search | Benchmarks de tempo de ciclo para o tipo de processo |

---

## Procedimento

### Passo 1: Identificar o Processo
- Confirmar o nome, dono e escopo do processo com o usuário
- Levantar: qual é o trigger? Qual é o output esperado?
- Perguntar: quantas vezes executa por semana? Quanto tempo leva hoje?
- Sinalizar se há key person risk: "Se [dono] sair amanhã, quem executa?"

### Passo 2: Documentar o Estado Atual (AS-IS)
- Mapear cada etapa em sequência: Quem faz? O que faz? Com qual ferramenta? Quanto tempo leva?
- Identificar decisões (pontos de bifurcação): "Se X, então Y; Se não, então Z"
- Documentar exceções conhecidas: o que foge do fluxo padrão e como é tratado
- Usar template: `templates/process-map-template.md`

### Passo 3: Identificar Gargalos e Riscos
- Para cada etapa, perguntar: onde trava? Por quê?
- Classificar gargalos:
  - **Fila:** Trabalho acumulado esperando uma pessoa
  - **Dependência:** Etapa parada esperando outra terminar
  - **Decisão:** Precisa de aprovação que demora
  - **Conhecimento:** Só uma pessoa sabe fazer (key person risk)
  - **Ferramenta:** Limitação técnica impede avançar
- Estimar: quantas horas/semana são perdidas em cada gargalo?

### Passo 4: Identificar Oportunidades de Automação
- Para cada etapa manual, perguntar: isso repete mais de 3x/semana?
- Verificar: os inputs são padronizados e as regras são claras?
- Se sim, aplicar `checklists/checklist-automation-readiness.md` antes de recomendar automação
- Listar candidatos a automação priorizados por (frequência × tempo economizado)

### Passo 5: Propor Estado Futuro (TO-BE)
- Redesenhar o processo eliminando etapas desnecessárias (Eric Ries: eliminar > automatizar)
- Propor automações validadas pelo checklist de prontidão
- Estimar novo tempo de ciclo com as melhorias
- Definir quem é o owner do processo no TO-BE (não pode ser a mesma 1 pessoa crítica)

### Passo 6: Documentar o SOP
- Preencher `templates/process-map-template.md` com AS-IS, TO-BE, automações e owner
- Publicar no Google Drive na estrutura PARA: `2. Areas/[área]` ou `1. Projects/` se ativo
- Comunicar ao dono do processo e ao time que depende dele

---

## Exemplo: Onboarding de Novo Restaurante ({{empresa}})

### Contexto
- **Owner atual:** Juliana (CS)
- **Frequência:** 1-2x/semana ({{num_clientes}} clientes → meta 23)
- **Tempo atual:** 5 dias
- **Meta:** 2 dias (ver OKRs Q2 2026)
- **Key person risk:** Sem Juliana, o onboarding para

### AS-IS (mapeamento inicial)
| Etapa | Quem | Ferramenta | Tempo | Gargalo? |
|-------|------|-----------|-------|---------|
| Receber dados do restaurante | Juliana | Email/WhatsApp | 1h | Sim — dados chegam incompletos |
| Criar conta e configurar plataforma | Juliana | Sistema interno | 3h | Sim — manual, sem template |
| Integrar iFood/Rappi | Juliana + Lucas | API + sistema | 4h | Sim — Lucas é dependência |
| Treinar proprietário/responsável | Juliana | Videochamada | 2h | Não |
| Validar funcionamento + feedback | Juliana | WhatsApp | 2 dias | Sim — wait time alto |

### Gargalos Identificados
1. Dados incompletos na entrada → formulário de coleta resolve
2. Configuração manual sem template → checklist + template de setup
3. Dependência de Lucas para integrações → SOP técnico que Juliana executa sozinha
4. Wait time pós-treinamento → automação de acompanhamento (trigger: D+1, D+3)

### TO-BE (proposta)
- Formulário de entrada estruturado (Google Forms ou similar) — elimina 80% das idas e vindas
- Template de configuração com checklist — Juliana (ou qualquer CS Jr.) executa sem Lucas
- SOP de integração técnica documentado por Lucas — tira key person risk
- Sequência automática de follow-up D+1, D+3, D+7 — reduz wait time de 2 dias para 4h
- **Estimativa novo ciclo:** 2 dias (meta atingida)

---

## Output Esperado

```
PROCESSO MAPEADO: [nome]
OWNER: [quem]
FREQUÊNCIA: [N x/semana]
TEMPO ATUAL: [N dias/horas]
TEMPO PROPOSTO: [N dias/horas] — redução de [%]

AS-IS: [tabela de etapas com tempo e gargalos]
GARGALOS IDENTIFICADOS:
  1. [descrição] — impacto: [Xh/semana]
  2. [descrição] — impacto: [Xh/semana]
KEY PERSON RISK: [sim/não — quem — o que morre]

TO-BE:
  Etapas eliminadas: [lista]
  Automações propostas: [lista com checklist de prontidão aplicado]
  Novo owner: [quem]

SOP: publicado em [caminho no Drive]
PRÓXIMA AÇÃO: [o que fazer hoje para iniciar implementação]
```

## Checklist de Validação (QA)
- [ ] Trigger e output do processo estão claros?
- [ ] Todas as etapas têm dono, ferramenta e tempo estimado?
- [ ] Key person risk foi avaliado?
- [ ] Gargalos foram classificados por tipo e impacto quantificado?
- [ ] Automações passaram pelo `checklist-automation-readiness.md`?
- [ ] TO-BE é realista para o contexto ({{num_pessoas}} pessoas, recursos limitados)?
- [ ] SOP foi publicado no Google Drive (PARA)?
- [ ] Owner do processo TO-BE foi definido?
