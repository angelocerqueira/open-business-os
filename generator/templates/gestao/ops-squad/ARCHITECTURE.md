# OPS Squad — Arquitetura Completa
> Versão: 1.0 — Operações Inteligentes para Startup Scaling
> Localização: `/gestao/ops-squad/`

---

## Visão Geral

O OPS Squad é um departamento de operações AI composto por **agentes especializados**, **tasks executáveis**, **checklists de validação**, **workflows orquestrados**, **frameworks**, **templates** e **guias de voz**.

### Propósito
Transformar operações caóticas em sistemas repetíveis, automatizados e mensuráveis. Diferente de frameworks enterprise (Six Sigma, BPM), o OPS Squad foca em **startup scaling pragmático** — eliminar gargalos, automatizar o que repete, e medir o que importa.

### Princípio Central
> "98% trabalham DENTRO do sistema. 2% trabalham NO sistema. Nós somos os 2%." — Sam Carpenter

### Estrutura Atual

| Categoria | Arquivos |
|-----------|----------|
| Config (orquestrador) | 1 (ops-strategist) |
| Agentes | 1 ativo (Tiago Forte) + 4 para expansão |
| Tasks | 1 |
| Checklists | 1 |
| Workflows | 1 |
| Frameworks | 1 |
| Templates | 1 |
| Voice | 1 |

---

## Estrutura de Pastas

```
ops-squad/
├── ARCHITECTURE.md              ← Este documento
│
├── config/
│   └── ops-strategist.md        ← Orquestrador do squad
│
├── agents/                      ← Conselheiros especializados
│   └── tiago-forte.md           ← Knowledge Management, Second Brain, PARA
│
├── tasks/                       ← Tasks executáveis
│   └── task-process-mapping.md  ← Mapear processo end-to-end
│
├── checklists/
│   └── checklist-automation-readiness.md  ← Validar prontidão para automação
│
├── workflows/
│   └── wf-ops-diagnostic.yaml   ← GEARS Diagnostic workflow
│
├── frameworks/
│   └── gears-framework.md       ← Framework GEARS com 5 dimensões
│
├── templates/
│   └── process-map-template.md  ← Template de mapeamento de processo
│
└── voice/
    └── voice-forte.md           ← Guia de voz — Tiago Forte
```

---

## Agentes do Squad

### Ativo

| Agente | Arquivo | Especialidade |
|--------|---------|---------------|
| **Ops Strategist** | `config/ops-strategist.md` | Orquestrador — GEARS, diagnóstico, coordenação |
| **Tiago Forte** | `agents/tiago-forte.md` | Knowledge Management, PARA Method, Second Brain |

### Para Expansão

| Agente | Especialidade | Quando Adicionar |
|--------|---------------|-----------------|
| **Sam Carpenter** | SOPs, Systems Mindset, Work the System | Quando houver >5 processos a documentar |
| **Eric Ries** | Lean Ops, eliminação de desperdício, Kaizen | Quando a prioridade for simplificar e cortar |
| **Ben Tossell** | No-Code, Low-Code, automação N8N/Make | Quando automações se tornarem recorrentes |
| **Carl Anderson** | Data Ops, Dashboards, Decision Intelligence | Quando houver necessidade de dashboards operacionais |

---

## Framework Central: GEARS

O GEARS é o framework diagnóstico do OPS Squad. Todo diagnóstico começa por aqui antes de qualquer ação.

| Dimensão | O que Avalia | Pergunta Central |
|----------|-------------|-----------------|
| **G**argalos | Onde o fluxo trava | "Onde estamos esperando ou perdendo horas/semana?" |
| **E**ficiência | Desperdício e retrabalho | "O que fazemos que não gera valor para ninguém?" |
| **A**utomação | Processos automatizáveis | "O que repete mais de 3x/semana e segue regras fixas?" |
| **R**epetibilidade | Padronização e SOPs | "Se essa pessoa sair amanhã, o processo continua?" |
| **S**tack | Ferramentas e integração | "Alguma ferramenta está custando mais do que entregando?" |

> Framework completo: `frameworks/gears-framework.md`

---

## 4 Formatos de Sessão

### 1. GEARS Diagnostic
**Quando:** Diagnóstico operacional da empresa ou área específica.
**Output:** Mapa de gargalos priorizados + plano de ação 30 dias.
**Comando:** `*gears*`

### 2. Automation Sprint
**Quando:** Processo manual repetitivo identificado, integração entre ferramentas necessária.
**Output:** SOP do processo + automação configurada + métricas de monitoramento.
**Comando:** `*automate*`

### 3. Stack Review
**Quando:** Ferramentas demais, overlap, custos altos, nova ferramenta a avaliar.
**Output:** Stack map consolidado + recomendações de eliminação ou substituição.
**Comando:** `*stack*`

### 4. Ops Retrospective
**Quando:** Review semanal/mensal, checkpoint de OKRs.
**Output:** Métricas atualizadas + gargalos emergentes + priorização das próximas ações.
**Comando:** `*retro*`

---

## Contexto {{empresa}}

| Dimensão | Situação Atual |
|----------|---------------|
| Time | {{num_pessoas}} pessoas — Marina acumula CEO + vendas + CS |
| Maior gargalo | Onboarding de clientes dependente de Juliana (não documentado) |
| Key person risk | Rafael (dev sênior) sem plano de retenção; Juliana sem processo documentado |
| Stack atual | Ferramentas SaaS ~R$1.200/mês — oportunidade de auditoria |
| Processos documentados | Nenhum formalmente (base zero, normal nesse estágio) |
| Meta operacional | Escalar de 12 para 23 restaurantes sem aumentar headcount |

### Prioridades Operacionais (Q2 2026)

| Prioridade | Iniciativa | Impacto |
|-----------|-----------|---------|
| P0 | Documentar e automatizar onboarding de clientes | Reduzir de 5 dias para 2 dias (meta CS) |
| P0 | Liberar Marina de tarefas operacionais repetitivas | Desbloquear capacidade para vendas |
| P1 | Auditoria de stack — R$1.200/mês em SaaS | Reduzir ou justificar cada ferramenta |
| P1 | Documentar processos críticos com key person risk | Juliana + Lucas como prioridade |
| P2 | Knowledge base estruturada (PARA) | Onboarding da próxima contratação (SDR) |

### Princípio Operacional para 6 Pessoas
> Nenhuma recomendação pode ignorar o contexto: {{num_pessoas}} pessoas, burn de R$17k/mês, runway de 8 meses. Cada automação precisa ter ROI positivo em 3 meses. SOPs de 1-2 páginas. Checklists visuais. Zero burocracia.
