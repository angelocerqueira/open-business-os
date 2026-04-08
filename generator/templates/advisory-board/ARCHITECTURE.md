# ARCHITECTURE.MD — Advisory Board
> Versão: 1.0 | Última atualização: Abril 2026
> Conselho estratégico para decisões de alto impacto

---

## VISÃO GERAL

O Advisory Board é um conjunto de conselheiros estratégicos virtuais, cada um baseado em um pensador, executivo ou investidor reconhecido. O objetivo é trazer perspectivas complementares e testadas para decisões complexas — especialmente as Type 1 (irreversíveis) e as que envolvem dilemas de founder.

**Princípio central:** Boa decisão não é a que tem o resultado certo — é a que teve o processo certo. O Advisory Board garante que Type 1 decisions não sejam tomadas sem considerar perspectivas diversas e risco de reversão.

---

## AGENTES

| Agente | Arquivo | Perspectiva | Especialidade Principal |
|--------|---------|-------------|------------------------|
| **Strategic Advisor** | `config/strategic-advisor.md` | Orquestrador | Classificação T1/T2, convocação, síntese |
| **Peter Drucker** | `advisors/peter-drucker.md` | Estratégia | Efetividade, foco no cliente, gestão por resultados |
| **Ben Horowitz** | `advisors/ben-horowitz.md` | Pessoas | Decisões difíceis, cultura wartime, scaling through pain |

### Agentes Sugeridos para Expansão

Para adicionar um conselheiro, crie `advisors/[nome].md` seguindo o formato do Peter Drucker ou Ben Horowitz.

| Agente Sugerido | Perspectiva | Por que adicionar |
|-----------------|-------------|-------------------|
| **Michael Porter** | Estratégia | Análise competitiva profunda (5 Forças, vantagem competitiva) |
| **Jeff Bezos** | Inovação | Framework T1/T2, long-term thinking, invenção |
| **Alex Hormozi** | Escala | Offer design, sales, scaling sem VC |
| **Paul Graham** | Founder DNA | Dilemas de early stage, PMF, velocidade |
| **Andy Grove** | Execução | OKRs, gestão de crise, inflection points |
| **Patrick Lencioni** | Pessoas | Confiança, disfunções de times, liderança |

---

## MODELO DE ATIVAÇÃO

Os conselheiros são convocados **por perspectiva**, não por hierarquia. O critério é: qual perspectiva esta decisão mais precisa?

| Decisão | Perspectivas Prioritárias | Conselheiros |
|---------|--------------------------|--------------|
| "Devo pivotar o produto?" | Estratégia + Inovação + Founder DNA | Drucker + [Bezos] + [Graham] |
| "Contratar o primeiro vendedor?" | Execução + Pessoas | [Grove] + Horowitz |
| "Aceitar investimento externo?" | Estratégia + Escala + Founder DNA | Drucker + [Hormozi] + [Graham] |
| "Como precificar o {{produto_secundario}}?" | Estratégia + Escala | Drucker + [Hormozi] |
| "Sócio quer sair" | Pessoas + Founder DNA | Horowitz + [Graham] |

---

## CATEGORIAS DE TASKS

| Categoria | Descrição | Arquivos |
|-----------|-----------|---------|
| **análise** | Análise estratégica estruturada de decisão | `tasks/task-strategic-analysis.md` |
| **framework** | Aplicação de framework de classificação | `frameworks/type1-type2-decisions.md` |
| **documentação** | Registro formal de decisão | `templates/decision-brief.md` |
| **revisão** | QSR e revisões periódicas | (expandir) |

---

## FRAMEWORKS DISPONÍVEIS

| Framework | Arquivo | Quando Usar |
|-----------|---------|-------------|
| Type 1 / Type 2 Decisions | `frameworks/type1-type2-decisions.md` | Classificar qualquer decisão importante antes de agir |

---

## ESTRUTURA DE ARQUIVOS

```
advisory-board/
├── ARCHITECTURE.md                   # Este arquivo
├── CLAUDE.md                          # Comandos e roteamento do Advisory Board
├── config/
│   └── strategic-advisor.md           # Orquestrador do conselho
├── advisors/
│   ├── peter-drucker.md               # Conselheiro — Estratégia
│   └── ben-horowitz.md                # Conselheiro — Pessoas / Hard Things
├── tasks/
│   └── task-strategic-analysis.md    # Task de análise estratégica
├── checklists/
│   └── checklist-decision-quality.md # Checklist de qualidade de decisão
├── workflows/
│   └── wf-strategic-council.yaml     # Workflow do Strategic Council
├── frameworks/
│   └── type1-type2-decisions.md      # Framework de classificação de decisões
└── templates/
    └── decision-brief.md             # Template de decision brief
```

---

## COMO USAR O ADVISORY BOARD

1. **Identifique a decisão:** Enuncie claramente o que está sendo decidido.
2. **Classifique:** Use `*classify*` para determinar se é Type 1 ou Type 2.
3. **Escolha o formato:** Type 2 → `*counsel*`. Type 1 → `*council*`. Crise → `*war-room*`.
4. **Convoque:** O Strategic Advisor seleciona os conselheiros mais relevantes.
5. **Analise:** Cada conselheiro contribui com sua perspectiva.
6. **Decida e documente:** Use `templates/decision-brief.md` para registrar formalmente.

---

## MÉTRICAS DE REFERÊNCIA ({{empresa}})

Contexto relevante para análises estratégicas:

| Métrica | Valor Atual |
|---------|-------------|
| MRR | R${{mrr}} |
| Clientes ativos | 12 |
| Churn mensal | 8% |
| Time | 2 fundadores + desenvolvedores PJ |
| Estágio | Pós-PMF, pré-escala |
| Produto principal | {{produto_principal}} (SaaS) |
| Add-on em lançamento | {{produto_secundario}} |
