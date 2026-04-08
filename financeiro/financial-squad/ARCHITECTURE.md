# ARCHITECTURE.MD — Financial Squad
> Versão: 1.0
> Área: Financeiro
> Última atualização: Abril 2026

---

## VISÃO GERAL

O Financial Squad é o sistema de agentes financeiros da Nova Safra Digital. Seu objetivo é transformar dados brutos em inteligência financeira acionável — com foco em unit economics, runway management e pricing para uma startup SaaS B2B em pré-escala.

**Filosofia central:** Não existe decisão estratégica sem clareza financeira. O Financial Squad não é sobre contabilidade — é sobre entender quais métricas realmente importam e agir sobre elas antes que o caixa acabe.

---

## AGENTES

### Estrutura de Tiers

```
Tier 0 (Orquestrador)
└── CFO Chief — coordena, sintetiza, entrega plano de ação

Tier 1 (Especialistas Ativos)
└── Aswath Damodaran — valuation, unit economics, métricas que importam

[Expansão futura]
Tier 2 (Especialistas Pendentes)
├── Eliyahu Goldratt — Teoria das Restrições aplicada a cash flow
├── Warren Buffett — qualidade do negócio, alocação de capital
└── Alex Hormozi — pricing baseado em valor, estruturação de ofertas
```

### Perfil dos Agentes Ativos

| Agente | Papel | Foco Principal | Arquivo |
|--------|-------|----------------|---------|
| CFO Chief | Orquestrador | Síntese financeira, runway, priorização | `config/cfo-chief.md` |
| Aswath Damodaran | Especialista | Valuation, unit economics, métricas | `agents/aswath-damodaran.md` |

---

## ESTRUTURA DE ARQUIVOS

```
financial-squad/
├── ARCHITECTURE.md          ← este arquivo
├── config/
│   └── cfo-chief.md         ← orquestrador do squad
├── agents/
│   └── aswath-damodaran.md  ← especialista em valuation/metrics
├── tasks/
│   └── task-unit-economics.md
├── checklists/
│   └── checklist-financial-health.md
├── workflows/
│   └── wf-monthly-close.yaml
├── frameworks/
│   └── saas-metrics.md
├── templates/
│   └── financial-report.md
└── voice/
    └── voice-damodaran.md
```

---

## CAPACIDADES DO SQUAD

### Tasks Disponíveis
| Task | Descrição | Agente Principal |
|------|-----------|-----------------|
| `task-unit-economics` | Calcular CAC, LTV, LTV/CAC, payback, margem | Damodaran |

### Workflows Disponíveis
| Workflow | Cadência | Descrição |
|----------|----------|-----------|
| `wf-monthly-close` | Mensal | Fechamento financeiro + atualização de métricas |

### Frameworks Disponíveis
| Framework | Descrição |
|-----------|-----------|
| `saas-metrics` | 5 métricas essenciais SaaS com fórmulas e benchmarks |

---

## MODELO DE ATIVAÇÃO

### Hierarquia
1. Usuário → @financeiro (CLAUDE.md)
2. @financeiro → CFO Chief (comandos rápidos ou tasks)
3. CFO Chief → Damodaran (análises específicas de métricas/valuation)
4. Damodaran → CFO Chief (resultado)
5. CFO Chief → Usuário (síntese executiva)

### Quando Escalar
- Decisão de pricing com impacto >R$5k no MRR → @orquestrador
- Decisão de captação/investimento → Advisory Board
- Análise de pipeline necessária → @comercial (READ do CRM)

---

## EXPANSÃO FUTURA

### Próximos Agentes Recomendados

**Eliyahu Goldratt (Teoria das Restrições)**
- Quando adicionar: quando o gargalo de crescimento não for mais funding, mas capacidade operacional
- Foco: identificar o único constraint que limita o throughput financeiro

**Warren Buffett**
- Quando adicionar: quando a empresa tiver caixa positivo e precisar alocar capital com racionalidade
- Foco: qualidade do negócio, moat, retorno sobre capital investido

**Alex Hormozi**
- Quando adicionar: quando houver evidência de que o pricing atual está deixando valor na mesa
- Foco: estrutura de oferta, pricing baseado em transformação, upgrade de planos

---

## PRINCÍPIOS DO SQUAD

1. **Runway > Tudo.** Com 8 meses de caixa, cada decisão é filtrada pelo impacto no runway.
2. **Métricas que importam vs. métricas de vaidade.** Receita bruta é vaidade; margem de contribuição é sanidade.
3. **Velocidade > Perfeição.** Uma análise 80% correta tomada hoje vale mais que 100% tomada em 3 semanas.
4. **Context over frameworks.** Benchmarks SaaS são referência, não lei. O contexto da Nova Safra é único.
5. **Sem surpresas para o founder.** O CFO Chief alerta desvios antes que virem crises.
