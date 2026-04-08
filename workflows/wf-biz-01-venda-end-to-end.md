# WF-BIZ-01: Venda End-to-End
> Workflow cross-área | Recorrente | Ativado para cada oportunidade qualificada

---

## Identificação

| Campo | Valor |
|-------|-------|
| **ID** | WF-BIZ-01 |
| **Nome** | Venda End-to-End |
| **Tipo** | Recorrente (por oportunidade) |
| **Dono** | @comercial |
| **Áreas envolvidas** | @comercial, @financeiro (deals >R$10k), @customer-success |
| **Duração estimada** | 22 dias (individual) / 45 dias (enterprise) |
| **SLA de conversão** | Lead → Contrato ≤ 30 dias (individual), ≤ 60 dias (enterprise) |

---

## Quando Usar

- Novo lead qualificado entra no CRM com score MEDDIC ≥ 40
- Lead inbound responde a campanha de nutrição e agenda demo
- Indicação de cliente existente com perfil ICP confirmado
- Piloto gratuito (trial) chegando ao fim do prazo (conversão)

---

## Pré-requisitos

- Lead cadastrado no CRM (Clint) com dados mínimos: nome, empresa, cargo, telefone
- Perfil ICP preenchido (tipo de estabelecimento, nº unidades, faturamento estimado)
- Demo environment disponível e atualizado

---

## Fases do Workflow

### Fase 1: Qualificação
**Agente:** @comercial.pipeline
**Duração estimada:** 1–3 dias

**Tarefas referenciadas:**
- `comercial/tasks/qualificação-meddic.md`
- `comercial/tasks/classificação-abc.md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| Clint CRM | Criar/atualizar deal | READ+WRITE |
| Clint CRM | Adicionar tags de qualificação | READ+WRITE |

**Procedimento:**
1. Preencher scorecard MEDDIC:
   - **M** — Métrica: qual indicador financeiro está ruim? (ex: CMV acima de 35%, desperdício mensal >R$3k)
   - **E** — Economic Buyer: quem aprova a compra? É o proprietário?
   - **D** — Decision Criteria: o que vai pesar na escolha?
   - **D** — Decision Process: quantas pessoas precisam aprovar?
   - **I** — Identify Pain: qual a dor principal? (cardápio manual, estoque no braço, delivery desintegrado?)
   - **C** — Champion: tem alguém interno que vai defender a solução?
2. Classificar como A (>70 pontos), B (40–70), C (<40):
   - **A:** Avançar para demo imediatamente
   - **B:** Nutrir com caso de uso específico antes da demo
   - **C:** Mover para nurturing de longo prazo
3. Atualizar deal no Clint com score e classificação

**Output esperado:**
- Deal classificado no CRM (tag: A/B/C)
- Agenda de demo confirmada (leads A e B qualificados)
- Mapa de dores preenchido

---

### Fase 2: Negociação e Proposta
**Agentes:** @comercial.closer | @financeiro.pricing (deals >R$10k/mês)
**Duração estimada:** 5–15 dias

**Tarefas referenciadas:**
- `comercial/tasks/demo-script.md`
- `comercial/tasks/proposta-customizada.md`
- `comercial/tasks/mapa-objeções.md`
- `financeiro/tasks/pricing-deal-analysis.md` (enterprise)

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| Clint CRM | Registrar reuniões e follow-ups | READ+WRITE |
| Clint CRM | Atualizar estágio do deal | READ+WRITE |

**Procedimento:**

**2.1 Demo Personalizada**
- Preparar demo com dados do segmento do lead (ex: restaurante de 2 unidades, churrascaria, delivery-heavy)
- Focar nos 2–3 módulos mais relevantes para a dor identificada na qualificação
- Calcular ROI estimado ao vivo: "Se você tem R$3k/mês de desperdício, o sistema paga em X dias"

**2.2 Mapeamento de Objeções (Nova Safra — objeções comuns)**
| Objeção | Resposta padrão | Escalação |
|---------|----------------|-----------|
| "Minha equipe não vai adotar" | Mostrar onboarding de 2 dias + suporte incluso | Case do cliente similar |
| "Já tentei sistema e não funcionou" | Perguntar o que falhou antes; posicionar diferencial de foco em foodservice | Demo hands-on |
| "Está caro" | ROI: 1 ruptura evitada/mês já paga o sistema | Calcular junto |
| "Quero integrar com meu delivery" | Confirmar integrações iFood/Rappi; 99Food em maio | Roadmap |
| "Preciso pensar" | Marcar próximo passo específico (ligação em 3 dias) | Não deixar aberto |

**2.3 Proposta**
- Usar template de proposta padrão
- Para deals >R$10k/mês: @financeiro.pricing valida estrutura de desconto e condições de pagamento
- Incluir: plano recomendado, módulos, preço, ROI estimado, prazo de onboarding, termos

**Output esperado:**
- Proposta enviada (PDF ou link)
- Prazo de resposta definido (máx. 7 dias corridos)
- Próximo passo agendado no CRM

---

### Fase 3: Fechamento
**Agente:** @comercial.closer
**Duração estimada:** 2–5 dias

**Tarefas referenciadas:**
- `comercial/tasks/fechamento-contrato.md`
- `comercial/tasks/registro-perda.md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| Clint CRM | Atualizar deal para Ganho ou Perda | READ+WRITE |
| Clint CRM | Registrar motivo de perda | READ+WRITE |

**Procedimento — Fechamento Positivo:**
1. Confirmar assinatura de contrato (mensal ou anual)
2. Processar primeiro pagamento
3. Marcar deal como "Ganho" no CRM
4. Tag: tipo de plano (Starter / Pro / Multi-Unidade)
5. Acionar handoff para CS (iniciar Fase 4)

**Procedimento — Fechamento Negativo (Perda):**
1. Registrar motivo de perda no CRM (categoria obrigatória):
   - Preço — sem orçamento
   - Preço — concorrente mais barato
   - Funcionalidade — missing feature crítica
   - Timing — não é prioridade agora
   - Concorrente — foi para Saipos / Goomer / Orca
   - Inativo — não respondeu mais
2. Classificar se é perda temporária (manter em nurturing) ou definitiva
3. Se perda por funcionalidade: escalação para @produto com feedback

**Output esperado:**
- Deal atualizado como Ganho ou Perda com motivo registrado
- Contrato assinado (se ganho)
- Trigger de handoff enviado ao CS (se ganho)

---

### Fase 4: Handoff para CS
**Agente:** @customer-success
**Duração estimada:** 1 dia (kickoff) + 2 dias (onboarding)

**Tarefas referenciadas:**
- `customer-success/tasks/kickoff-onboarding.md`
- `customer-success/tasks/health-score-setup.md`

**Ferramentas MCP:**
| Ferramenta | Ação | Permissão |
|-----------|------|-----------|
| Clint CRM | Consultar dados do deal e contato | READ |

**Procedimento:**
1. Receber briefing do @comercial: plano contratado, dores identificadas, expectativas do cliente, contatos internos (proprietário + operador da cozinha)
2. Agendar kickoff em até 48h após assinatura
3. No kickoff:
   - Confirmar objetivos do cliente (o que ele espera em 30 dias)
   - Definir configuração inicial: módulos ativos, integrações a conectar, usuários
   - Apresentar plano de onboarding (2 dias) e cronograma de acompanhamento
4. Iniciar health score: definir baseline de engajamento Day 1

**Output esperado:**
- Cliente onboardado com todos os módulos contratados ativos
- Health score configurado (alvo: verde em 30 dias)
- Check-in de 30 dias agendado

---

## Critérios de Sucesso

| Métrica | Meta |
|---------|------|
| Taxa de conversão lead qualificado → contrato | ≥ 25% |
| Ciclo médio (individual) | ≤ 22 dias |
| Ciclo médio (enterprise) | ≤ 45 dias |
| Handoff sem atrito (kickoff em ≤ 48h) | ≥ 90% dos casos |
| NPS da primeira semana (onboarding) | ≥ 8 |

---

## Notas Contextuais — Nova Safra Digital

- **Piloto enterprise ativo:** Cantina do Sul (8 unidades, R$9.600/mês potencial) — acompanhar como oportunidade crítica para Q2 2026. Decisão em maio. Acionar @financeiro.pricing desde a fase de proposta.
- **Canal de indicação:** 35% dos clientes atuais vieram por indicação (CAC R$800 vs. R$3.400 do Google Ads). Priorizar fechamento de indicações.
- **Objeção de adoção:** A mais frequente no mercado de restaurantes. Demonstrar facilidade de uso é mais eficaz do que argumentar preço.
- **Churn de 8%:** Sinal de que a promessa de venda precisa estar alinhada com o que CS consegue entregar. Nunca prometer onboarding instantâneo se o cliente tem sistema legado a migrar.

---

## Escalações

| Situação | Escalação |
|---------|-----------|
| Deal enterprise (>R$10k/mês) | @financeiro.pricing para validar desconto |
| Perda por funcionalidade | @produto para registrar feedback |
| Piloto não converte em 60 dias | @orquestrador para análise cross-área |
| Churn dentro de 90 dias do fechamento | @customer-success + @comercial para análise de causa-raiz |
