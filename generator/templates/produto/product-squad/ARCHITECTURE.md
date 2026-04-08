# ARCHITECTURE.MD — Product Squad
> Versão: 1.0 | Área: Produto & Tecnologia
> Squad especializado em discovery, priorização e estratégia de produto SaaS.

---

## VISÃO GERAL

O Product Squad é estruturado em torno de um orquestrador (Product Strategist) e agentes especializados baseados nos principais pensadores e métodos de produto modernos. O squad opera no modelo de discovery contínuo: entrevistas toda semana, hipóteses explícitas, testes antes de construir.

**Princípio central:** "Não escale o que não funciona. Prove PMF antes de investir em growth."

---

## AGENTES IMPLEMENTADOS

### Tier 0 — Orquestrador

| Agente | Arquivo | Papel |
|--------|---------|-------|
| Product Strategist | `config/product-strategist.md` | Orquestrador do squad. Decompõe problemas, convoca agentes, sintetiza recomendações. |

### Tier 1 — Discovery Specialist

| Agente | Arquivo | Especialidade |
|--------|---------|---------------|
| Teresa Torres | `agents/teresa-torres.md` | Discovery contínuo, Opportunity Solution Trees, entrevistas semanais, assumption testing. |

---

## AGENTES SUGERIDOS PARA EXPANSÃO

Os agentes abaixo são recomendados para fases mais avançadas do produto. Adicione conforme a necessidade do momento.

| Agente | Especialidade | Quando Adicionar |
|--------|---------------|-----------------|
| **Marty Cagan** | Product management moderno, empowered teams, cultura de produto | Quando contratar PMs e precisar estruturar um time de produto sênior |
| **Sean Ellis** | Growth hacking, PMF measurement, activation loops | Quando atingir >50 clientes e precisar acelerar crescimento sistematicamente |
| **Gibson Biddle** | Strategy, hypothesis-driven roadmaps, Netflix product thinking | Quando o roadmap precisar de visão de longo prazo mais estruturada |
| **Lenny Rachitsky** | B2B SaaS growth, retention, metrics benchmarks | Quando quiser benchmarks de mercado e estratégias de retenção por segmento |

---

## FRAMEWORK CENTRAL: STORM Diagnostic

O STORM é a ferramenta de diagnóstico padrão do squad. Use no início de cada ciclo de planejamento ou quando sentir que o produto está desalinhado.

```
S — Strategy:   Para onde estamos indo? Qual o outcome do próximo trimestre?
T — Target:     Quem é o cliente? Qual segmento estamos servindo agora?
O — Opportunity: Quais problemas reais precisamos resolver? (baseado em entrevistas)
R — Risk:       O que pode dar errado? Quais hipóteses ainda não foram testadas?
M — Metrics:    Como medimos sucesso? Quais métricas guiam decisões?
```

Ver framework completo em `frameworks/storm-diagnostic.md`.

---

## FORMATOS DE SESSÃO

| Formato | Comando | Descrição |
|---------|---------|-----------|
| Discovery Cycle | `*discovery*` | Iniciar ou revisar ciclo semanal de entrevistas e OST |
| Prioritization Sprint | `*prioritize*` | Priorizar backlog com RICE ou impacto/esforço |
| Roadmap Review | `*roadmap*` | Montar ou revisar roadmap trimestral com OKRs |
| Experiment Design | `*experiment*` | Desenhar experimento para hipótese específica |
| Metric Review | `*metric*` | Definir ou revisar North Star Metric e métricas de suporte |

---

## ARQUIVOS DO SQUAD

```
product-squad/
├── ARCHITECTURE.md              — este arquivo
├── config/
│   └── product-strategist.md   — orquestrador, comandos, síntese
├── agents/
│   └── teresa-torres.md        — discovery contínuo, OST
├── tasks/
│   └── task-opportunity-mapping.md  — mapear oportunidades com OST
├── checklists/
│   └── checklist-discovery.md  — validação antes de construir
├── workflows/
│   └── wf-discovery-cycle.yaml — ciclo semanal de discovery
├── frameworks/
│   └── storm-diagnostic.md     — diagnóstico estratégico S.T.O.R.M.
├── templates/
│   └── opportunity-solution-tree.md  — template OST preenchível
└── voice/
    └── voice-torres.md         — como Teresa Torres pensa e comunica
```

---

## REGRAS DE OPERAÇÃO

1. **Discovery antes de construção.** Nenhuma feature entra no roadmap sem pelo menos 3 entrevistas com clientes reais.
2. **Hipóteses explícitas.** Toda decisão de produto deve ter a hipótese que está sendo testada documentada.
3. **Outcomes, não outputs.** O roadmap é organizado por problema a resolver, não por lista de features.
4. **Ciclo semanal mínimo.** O squad assume que a equipe faz ao menos 2 entrevistas de clientes por semana.
5. **Dados reais do context.md.** Nunca inventar métricas. Se o dado não existe, recomendar como coletá-lo.
