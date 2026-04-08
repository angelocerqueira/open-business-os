# ARCHITECTURE.MD — CS Squad
> Versão: 1.0 | Última atualização: Abril 2026
> Squad especializado em customer success para SaaS B2B foodservice

---

## VISÃO GERAL

O CS Squad é um conjunto de agentes de IA especializados em retenção, expansão e sucesso de clientes, cada um fundamentado na metodologia de um especialista reconhecido. O objetivo é ter perspectivas complementares disponíveis sob demanda — do health score ao upsell, do onboarding ao NPS.

**Princípio central:** Sucesso do cliente é proativo. Se você está esperando o cliente reclamar, já perdeu a batalha da retenção.

**Framework central:** HEART (Health, Engagement, Activation, Revenue, Trust)

---

## AGENTES

| Agente | Arquivo | Role | Especialidade Principal |
|--------|---------|------|------------------------|
| **CS Strategist** | `config/cs-strategist.md` | Orquestrador | Direção estratégica de CS, roteamento, síntese HEART |
| **Lincoln Murphy** | `agents/lincoln-murphy.md` | Core | Health scores, desired outcome, churn prevention, expansion |

### Agentes Sugeridos para Expansão

Estes agentes não estão implementados neste template, mas seguem o mesmo padrão de arquivo. Para adicionar, crie `agents/[nome].md` seguindo o formato do Lincoln Murphy.

| Agente Sugerido | Especialidade | Por que adicionar |
|-----------------|---------------|-------------------|
| **Donna Weber** | Onboarding orquestrado, time-to-value | Quando o onboarding for o principal motivo de churn |
| **Nick Mehta** | CS como função estratégica, CS Ops, métricas | Quando montar estrutura formal de CS com time |
| **Jason Lemkin** | CS para SaaS pós-Series A, expansão de receita | Quando o foco mudar para NRR e growth da base |
| **Rob Markey** | NPS como sistema de gestão, closed-loop feedback | Quando implementar programa formal de VoC |

---

## CATEGORIAS DE TASKS

| Categoria | Descrição | Arquivos |
|-----------|-----------|---------|
| **health** | Construção e manutenção de health scores | `tasks/task-health-score.md` |
| **onboarding** | Processo de ativação e time-to-first-value | `checklists/checklist-onboarding.md`, `workflows/wf-onboarding.yaml` |
| **retenção** | Churn prevention, intervenção de risco | (expandir) |
| **expansão** | Upsell, cross-sell, advocacy | (expandir) |
| **voc** | NPS, feedback, voz do cliente | `templates/qbr-template.md` |

---

## FRAMEWORKS DISPONÍVEIS

| Framework | Arquivo | Quando Usar |
|-----------|---------|-------------|
| HEART Framework | `frameworks/heart-framework.md` | Diagnóstico completo da saúde da base de clientes |

---

## ESTRUTURA DE ARQUIVOS

```
cs-squad/
├── ARCHITECTURE.md              # Este arquivo
├── config/
│   └── cs-strategist.md         # Orquestrador do CS Squad
├── agents/
│   └── lincoln-murphy.md        # Agente Lincoln Murphy (Core)
├── tasks/
│   └── task-health-score.md     # Task de construção de health score
├── checklists/
│   └── checklist-onboarding.md  # Checklist de onboarding de cliente
├── workflows/
│   └── wf-onboarding.yaml       # Workflow completo de onboarding
├── frameworks/
│   └── heart-framework.md       # Framework HEART de CS
├── templates/
│   └── qbr-template.md          # Template de QBR (Quarterly Business Review)
└── voice/
    └── voice-murphy.md           # Guia de voz do Lincoln Murphy
```

---

## MÉTRICAS DE REFERÊNCIA (Nova Safra Digital)

| Métrica | Atual | Meta Q2 |
|---------|-------|---------|
| Clientes ativos | 12 | 20 |
| Churn mensal | 8% | 4% |
| NPS | 52 | 65 |
| Tempo médio de onboarding | 5 dias | 3 dias |
| NRR | ~92% | >110% |
| Clientes com health verde | dado não levantado | >70% |

---

## COMO USAR O SQUAD

1. **Acesso via CS Strategist:** A maioria das perguntas passa pelo `config/cs-strategist.md`. Ele roteia para o agente certo.
2. **Acesso direto:** Para situações específicas (ex: preciso montar um health score), abrir diretamente o arquivo do agente ou framework.
3. **Tasks formais:** Para análises estruturadas, usar os arquivos em `tasks/`. Eles têm checklist de validação embutido.
4. **Workflows:** Para processos recorrentes (onboarding de novo cliente), seguir os YAMLs em `workflows/`.
