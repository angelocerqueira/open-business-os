# Framework GEARS — Diagnóstico Operacional
> Localização: `frameworks/gears-framework.md`
> Aplicação: Nova Safra Digital (SaaS B2B, 6 pessoas, gestão para restaurantes)

---

## O que é o GEARS

GEARS é o framework central de diagnóstico do OPS Squad. Antes de qualquer melhoria, automação ou mudança de ferramenta, o GEARS é aplicado para garantir que estamos resolvendo o problema certo — não apenas fazendo algo parecer produtivo.

**G** — Gargalos: onde o fluxo para ou desacelera
**E** — Eficiência: onde há desperdício de tempo e esforço
**A** — Automação: o que pode ser feito por máquina em vez de gente
**R** — Repetibilidade: o que já tem processo documentado e funcionando igual sempre
**S** — Stack: as ferramentas estão certas, integradas e com custo justificado?

> Regra de uso: sempre aplicar em sequência G → E → A → R → S. Não pule dimensões. Um gargalo não resolvido no G vai aparecer de novo no A como falsa oportunidade de automação.

---

## Dimensão G — Gargalos

### O que Avaliar
Onde o fluxo de trabalho para ou desacelera significativamente. Gargalo é qualquer ponto onde o processo espera — por uma pessoa, uma aprovação, uma ferramenta ou uma decisão.

### Perguntas Diagnósticas
1. Quais tarefas acumulam na mesa de uma única pessoa?
2. O que o time precisa esperar para poder avançar?
3. Quais decisões precisam de aprovação de alguém específico (geralmente Marina ou Lucas)?
4. Se [Juliana / Lucas / Marina] ficar doente 1 semana, o que para?
5. Onde o time reclama mais de lentidão?

### Tipos de Gargalo

| Tipo | Descrição | Exemplo (Nova Safra) |
|------|-----------|---------------------|
| **Fila** | Trabalho acumulado esperando recurso | Configurações de novos clientes na fila de Juliana |
| **Dependência** | Etapa parada esperando outra | Setup técnico esperando Lucas |
| **Decisão** | Precisa de aprovação que demora | Descontos e propostas fora do padrão esperando Marina |
| **Conhecimento** | Só uma pessoa sabe executar | Onboarding completo dependente de Juliana |
| **Ferramenta** | Limitação técnica impede avançar | Integração manual que deveria ser via API |

### Scoring (1-5)
| Score | Significado |
|-------|-------------|
| 5 | Gargalos críticos que param receita ou atendimento ao cliente |
| 4 | Gargalos que atrasam em >5h/semana por pessoa afetada |
| 3 | Gargalos que irritam mas não param operação |
| 2 | Lentidões pontuais, impacto controlado |
| 1 | Sem gargalos significativos identificados |

### Ação Trigger
- Score 4-5: resolver antes de qualquer outra iniciativa operacional
- Score 3: programar solução nas próximas 2 semanas
- Score 1-2: monitorar

---

## Dimensão E — Eficiência

### O que Avaliar
Quanto esforço é desperdiçado em atividades que não geram valor. Inclui retrabalho, reuniões sem decisão, handoffs desnecessários e tarefas que existem por inércia.

### Perguntas Diagnósticas
1. Existe alguma tarefa que o time faz toda semana mas ninguém sabe por quê?
2. Quantas reuniões terminam sem decisão ou ação clara?
3. Existe retrabalho frequente — algo que precisa ser refeito por erro ou falta de especificação?
4. Quantas vezes por semana alguém interrompe outra pessoa para pedir informação que poderia estar documentada?
5. Existe relatório ou documento que alguém cria mas ninguém lê?

### Framework TIMWOOD Adaptado para Startup

| Letra | Desperdício | Exemplo (Nova Safra) |
|-------|-------------|---------------------|
| **T** | Transferências | Dados de onboarding repassados via WhatsApp entre Marina e Juliana |
| **I** | Inventário | 5 restaurantes aguardando onboarding simultaneamente sem fila gerenciada |
| **M** | Movimentação | Alternar entre 6 ferramentas para completar 1 processo |
| **W** | Waiting (Espera) | Cliente esperando 2 dias por resposta que levaria 15 min |
| **O** | Overprocessing | Relatório de 10 páginas quando resumo de 1 página resolve |
| **O** | Overproduction | Criar material de treinamento antes de confirmar que cliente vai usar |
| **D** | Defeitos | Onboarding com erro de configuração que gera retrabalho em D+3 |

### Scoring (1-5)
| Score | Significado |
|-------|-------------|
| 5 | >30% do tempo da equipe em atividades sem valor |
| 4 | 20-30% do tempo em desperdício identificável |
| 3 | 10-20% do tempo em desperdício — melhoria viável |
| 2 | <10% — operação razoavelmente eficiente |
| 1 | Alta eficiência — melhorias são marginais |

### Ação Trigger
- Score 4-5: eliminar desperdícios antes de qualquer automação
- Score 3: programar eliminação nas próximas 2 semanas
- Score 1-2: manter monitoramento

---

## Dimensão A — Automação

### O que Avaliar
Quais processos manuais repetitivos poderiam ser automatizados com ROI positivo em até 3 meses. Automação não é fim — é meio. Só automatizar o que já passou pelas dimensões G e E.

### Perguntas Diagnósticas
1. Quais tarefas o time executa da mesma forma toda vez (sem variação significativa)?
2. Quais notificações, lembretes ou atualizações são enviados manualmente?
3. Existe alguma tarefa que seria diferente apenas se alguém esquecesse de fazer?
4. Quais dados são copiados de um sistema para outro manualmente?
5. O que acontece automaticamente no sistema que antes precisava de ação manual?

### Hierarquia de Automação (do mais simples ao mais complexo)

| Nível | Tipo | Exemplo (Nova Safra) |
|-------|------|---------------------|
| 1 | Eliminar | Reunião de alinhamento substituída por update escrito |
| 2 | Template | Configuração de novo cliente via checklist padronizado |
| 3 | Trigger simples | Email automático D+1 pós-onboarding (ferramenta de email) |
| 4 | Integração | iFood pedido → abate estoque automaticamente (já no produto) |
| 5 | Workflow | Formulário preenchido → cria conta → envia credenciais → inicia onboarding |
| 6 | Custom | IA analisa padrão de uso e alerta sobre risco de churn |

> Regra: sempre começar pelo nível mais baixo que resolve o problema. Não criar workflow complexo onde um template resolve.

### Checklist de Prontidão
Antes de qualquer automação, aplicar `checklists/checklist-automation-readiness.md`.

### Scoring (1-5)
| Score | Significado |
|-------|-------------|
| 5 | >50% dos processos recorrentes ainda são 100% manuais |
| 4 | Muitos processos repetitivos manuais com ROI claro para automação |
| 3 | Algumas automações de baixo hanging fruit disponíveis |
| 2 | Maioria das automações óbvias já implementadas |
| 1 | Alto nível de automação — melhorias são sofisticadas |

---

## Dimensão R — Repetibilidade

### O que Avaliar
Se os processos críticos estão documentados em SOPs e podem ser executados por qualquer pessoa treinada — não apenas pelo dono original.

### Perguntas Diagnósticas
1. Se um novo colaborador entrar hoje, ele consegue executar os processos críticos sem depender de uma pessoa?
2. Quantos processos têm SOP atualizado e acessível?
3. Quando um processo muda, a documentação é atualizada junto?
4. Existe algum processo que só "Fulano sabe fazer"?
5. O onboarding de novos colaboradores está documentado?

### Maturidade de Processo

| Nível | Descrição | Indicador |
|-------|-----------|-----------|
| 0 | Ad-hoc | Cada vez é diferente, sem padrão |
| 1 | Documentado | SOP existe mas pode não ser seguido |
| 2 | Padronizado | SOP é seguido consistentemente |
| 3 | Mensurado | SOP tem métricas de qualidade e tempo |
| 4 | Otimizado | Processo melhora continuamente com dados |

> Meta para Nova Safra Digital: todos os processos P0 em nível 2 até final do Q2 2026.

### Scoring (1-5)
| Score | Significado |
|-------|-------------|
| 5 | >70% dos processos críticos são ad-hoc ou não documentados |
| 4 | Processos críticos documentados mas não padronizados |
| 3 | Maioria padronizada com alguns gaps relevantes |
| 2 | Boa cobertura de SOPs — gaps são exceções |
| 1 | Alta repetibilidade — processos mensurados e melhorados |

---

## Dimensão S — Stack

### O que Avaliar
Se as ferramentas em uso estão certas para o estágio da empresa: sem overlaps, sem gaps, com custo justificado pelo valor entregue.

### Perguntas Diagnósticas
1. Alguma ferramenta faz a mesma coisa que outra (overlap)?
2. Existe necessidade operacional que não está coberta por nenhuma ferramenta (gap)?
3. Alguma ferramenta custa mais do que o valor que entrega?
4. As ferramentas conversam entre si ou há integração manual?
5. O time usa todas as funcionalidades pelo que paga?

### Critérios de Avaliação por Ferramenta

| Critério | Pergunta |
|----------|---------|
| **Uso real** | % do time que usa ativamente (>80% = ok) |
| **Custo por usuário** | Justo para o valor entregue? |
| **Integração** | Conecta com outras ferramentas do stack? |
| **Substituível** | Tem alternativa mais barata ou melhor integrada? |
| **Único** | Faz algo que nenhuma outra ferramenta faz? |

### Referência Stack Nova Safra Digital

| Categoria | Custo Atual | Avaliação |
|-----------|------------|-----------|
| CRM / CS / Pipeline | parte dos R$1.200/mês | Levantar ferramenta específica |
| Analytics | parte dos R$1.200/mês | Levantar ferramenta específica |
| Suporte ao cliente | parte dos R$1.200/mês | Levantar ferramenta específica |
| Infraestrutura cloud (AWS) | R$3.500/mês | Separado — gerido por Lucas |
| API Claude (IA) | R$800/mês | Separado — core do produto |
| Marketing (Google Ads) | R$4.500/mês | Separado — canal de aquisição |

> **Oportunidade identificada:** R$1.200/mês em "ferramentas SaaS" sem detalhamento. Auditoria de stack (`*stack*`) pode revelar overlaps ou ferramentas subutilizadas.

### Scoring (1-5)
| Score | Significado |
|-------|-------------|
| 5 | Stack caótico: overlaps, gaps, custo alto sem justificativa |
| 4 | Alguns overlaps ou ferramentas subutilizadas com custo relevante |
| 3 | Stack razoável com 1-2 oportunidades de melhoria |
| 2 | Stack bem calibrado — ajustes pontuais possíveis |
| 1 | Stack otimizado: cada ferramenta tem papel único e ROI positivo |

---

## GEARS Map — Output Final

Após aplicar as 5 dimensões, consolidar no GEARS Map:

```
GEARS MAP: [empresa/área] — [data]

SCORES:
  G - Gargalos:       [1-5] — [descrição resumida]
  E - Eficiência:     [1-5] — [descrição resumida]
  A - Automação:      [1-5] — [descrição resumida]
  R - Repetibilidade: [1-5] — [descrição resumida]
  S - Stack:          [1-5] — [descrição resumida]

SCORE GERAL: [média] — [diagnóstico geral]

TOP 3 PRIORIDADES:
  1. [dimensão + ação] — Owner: [pessoa] — Prazo: [data]
  2. [dimensão + ação] — Owner: [pessoa] — Prazo: [data]
  3. [dimensão + ação] — Owner: [pessoa] — Prazo: [data]

QUICK WINS (< 1 semana):
  1. [ação] — [impacto]
  2. [ação] — [impacto]

PRÓXIMA REVISÃO GEARS: [data — recomendado: 30 dias]
```
