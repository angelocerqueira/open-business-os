# ARCHITECTURE.MD — Commercial Squad
> Versão: 1.0 | Última atualização: Abril 2026
> Squad especializado em vendas B2B SaaS para foodservice

---

## VISÃO GERAL

O Commercial Squad é um conjunto de agentes de IA especializados em vendas, cada um fundamentado na metodologia de um vendedor ou teórico reconhecido. O objetivo é ter perspectivas complementares disponíveis sob demanda — do estratégico ao tático, do prospecting ao fechamento.

**Princípio central:** Pipeline é oxigênio. Sem deals entrando e avançando, nada mais importa.

---

## AGENTES

| Agente | Arquivo | Tier | Especialidade Principal |
|--------|---------|------|------------------------|
| **Sales Chief** | `config/sales-chief.md` | Orquestrador | Direção estratégica, roteamento, síntese |
| **Chet Holmes** | `agents/chet-holmes.md` | Core (0) | Dream 100, Education-Based Selling, foco nos melhores compradores |

### Agentes Sugeridos para Expansão

Estes agentes não estão implementados neste template, mas seguem o mesmo padrão de arquivo. Para adicionar, crie `agents/[nome].md` seguindo o formato do Chet Holmes.

| Agente Sugerido | Especialidade | Por que adicionar |
|-----------------|---------------|-------------------|
| **David Sandler** | Sandler Selling System, qualificação por dor | Quando o ciclo de venda estiver longo demais |
| **Neil Rackham** | SPIN Selling, vendas consultivas | Quando o ticket médio crescer (enterprise) |
| **Chris Voss** | Negociação, gestão de objeções difíceis | Quando deals ficarem travados em preço |
| **Aaron Ross** | Outbound previsível, SDR/AE split | Quando montar estrutura comercial escalável |
| **Jeb Blount** | Prospecção obsessiva, atividade de vendas | Quando o topo do funil precisar de volume |

---

## CATEGORIAS DE TASKS

| Categoria | Descrição | Arquivos |
|-----------|-----------|---------|
| **discovery** | Qualificação, discovery call, mapeamento de dor | `tasks/task-qualify-lead.md`, `checklists/checklist-discovery.md` |
| **pipeline** | Análise de funil, forecast, deal health | (expandir) |
| **negociação** | Objeções, propostas, fechamento | `templates/proposta-comercial.md` |
| **gestão** | Cadências, workflows, métricas comerciais | `workflows/wf-outbound.yaml` |

---

## FRAMEWORKS DISPONÍVEIS

| Framework | Arquivo | Quando Usar |
|-----------|---------|-------------|
| SPIN Selling | `frameworks/spin-selling.md` | Discovery e qualificação consultiva |

---

## ESTRUTURA DE ARQUIVOS

```
commercial-squad/
├── ARCHITECTURE.md          # Este arquivo
├── config/
│   └── sales-chief.md       # Orquestrador do squad
├── agents/
│   └── chet-holmes.md       # Agente Chet Holmes (Core)
├── tasks/
│   └── task-qualify-lead.md # Task de qualificação de lead
├── checklists/
│   └── checklist-discovery.md
├── workflows/
│   └── wf-outbound.yaml     # Cadência de prospecção outbound
├── frameworks/
│   └── spin-selling.md      # Framework SPIN Selling
├── templates/
│   └── proposta-comercial.md
└── voice/
    └── voice-chet.md        # Guia de voz do Chet Holmes
```

---

## MÉTRICAS DE REFERÊNCIA (Nova Safra Digital)

| Métrica | Atual | Meta Q2 |
|---------|-------|---------|
| Leads em pipeline | 85 | 120 |
| Taxa de conversão lead→cliente | 14% | 18% |
| Ciclo médio (individual) | 22 dias | 18 dias |
| Ciclo médio (enterprise) | 45 dias | 40 dias |
| Ticket médio | R$1.500/mês | R$1.650/mês |
| Win rate | 28% | 35% |

---

## COMO USAR O SQUAD

1. **Acesso via Sales Chief:** A maioria das perguntas passa pelo `config/sales-chief.md`. Ele roteia para o agente certo.
2. **Acesso direto:** Para situações específicas (ex: preciso do Dream 100), abrir diretamente o arquivo do agente.
3. **Tasks formais:** Para análises estruturadas, usar os arquivos em `tasks/`. Eles têm checklist de validação embutido.
4. **Workflows:** Para processos recorrentes (prospecção outbound), seguir os YAMLs em `workflows/`.
