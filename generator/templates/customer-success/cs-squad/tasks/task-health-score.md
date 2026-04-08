# TASK: Construir Health Score de Clientes
> Arquivo: `tasks/task-health-score.md`
> Agente responsável: Lincoln Murphy + CS Strategist
> Versão: 1.0

---

## OBJETIVO

Criar ou revisar o modelo de health score que mede, em uma escala de 0 a 100, o grau de saúde de cada cliente da base — permitindo intervenção proativa antes que o churn aconteça.

---

## QUANDO USAR ESTA TASK

- Empresa não tem health score definido
- Health score atual não está prevendo churn com antecedência
- Mudança de ICP ou de produto que exige revisão das dimensões
- Pós análise de churn com padrão identificado mas não monitorado

---

## PRÉ-REQUISITOS

- [ ] Acesso aos dados de uso do produto (logins, features ativas)
- [ ] Histórico de tickets de suporte (últimos 90 dias)
- [ ] Lista de clientes churned nos últimos 6 meses (para calibração)
- [ ] Definição clara do Desired Outcome por segmento de cliente
- [ ] Aprovação do responsável de CS para publicar o score

---

## PROCEDIMENTO

### Etapa 1 — Definir métricas de sucesso por segmento (30 min)
Para cada segmento de cliente (ex: restaurante individual, rede regional):
1. Qual é o Desired Outcome do cliente?
2. Quais comportamentos no produto indicam que ele está a caminho desse resultado?
3. Quais comportamentos indicam que ele está em risco?

**Output:** Tabela com segmento → Desired Outcome → métricas proxy de sucesso

### Etapa 2 — Selecionar dimensões e pesos (20 min)
Escolher de 3 a 6 dimensões mensuráveis. Cada dimensão recebe um peso (total = 100%).

**Dimensões recomendadas para SaaS foodservice:**

| Dimensão | Peso Sugerido | Dado Necessário |
|----------|---------------|-----------------|
| Frequência de uso | 30% | Logins/semana por usuário ativo |
| Profundidade de adoção | 25% | % de módulos contratados em uso |
| Saúde do suporte | 20% | Volume e severidade de tickets |
| Adimplência financeira | 15% | Status do pagamento mensal |
| Engajamento com CS | 10% | Taxa de resposta, participação em QBRs |

> Ajuste os pesos conforme os padrões de churn identificados na sua base. Se 70% dos churns foram precedidos por inadimplência, aumente o peso financeiro.

### Etapa 3 — Definir faixas de score por dimensão (20 min)
Para cada dimensão, definir o que é Verde, Amarelo e Vermelho:

**Exemplo — Frequência de uso:**
| Comportamento | Pontuação |
|---------------|-----------|
| ≥5 logins/semana por usuário ativo | 100 pontos |
| 3-4 logins/semana | 70 pontos |
| 1-2 logins/semana | 40 pontos |
| 0 logins na última semana | 0 pontos |

### Etapa 4 — Calcular score composto (10 min)
Score final = Σ (pontuação da dimensão × peso da dimensão)

**Faixas de saúde:**
| Score | Status | Ação |
|-------|--------|------|
| 76-100 | Verde (saudável) | Check-in mensal, conversa de expansão |
| 51-75 | Amarelo (atenção) | Check-in quinzenal, identificar fricção |
| 26-50 | Vermelho (risco) | Contato em 48h, plano de salvamento |
| 0-25 | Crítico | Intervenção imediata, escalação para founder |

### Etapa 5 — Validar com histórico de churn (30 min)
Aplicar o modelo retroativamente nos últimos 6 churns:
- O modelo teria identificado o risco com antecedência?
- Com quantos dias de antecedência?
- Qual dimensão era o maior sinal?

Se o modelo não identifica ≥70% dos churns com ≥30 dias de antecedência, revisar os pesos ou adicionar dimensões.

### Etapa 6 — Definir SLAs de ação por faixa (10 min)
| Status | SLA de Contato | Owner | Ação Padrão |
|--------|---------------|-------|-------------|
| Verde | 30 dias | CS | Check-in por e-mail ou mensagem |
| Amarelo | 14 dias | CS | Videochamada de alinhamento |
| Vermelho | 48 horas | CS + Founder | Reunião de salvamento com plano escrito |
| Crítico | 24 horas | Founder | Ligação imediata |

### Etapa 7 — Automatizar e agendar revisão (20 min)
- Configurar atualização do score: diária (uso) + mensal (financeiro + engajamento)
- Agendar revisão do modelo: a cada 90 dias ou após qualquer churn não previsto

---

## CHECKLIST DE VALIDAÇÃO (QA OBRIGATÓRIO)

Execute antes de publicar o health score:

- [ ] Todas as dimensões têm fonte de dados definida e disponível
- [ ] Os pesos somam exatamente 100%
- [ ] O modelo foi testado com histórico de churns passados
- [ ] Taxa de acerto ≥70% com ≥30 dias de antecedência
- [ ] SLAs de ação por faixa estão documentados e têm owner definido
- [ ] Responsável de CS revisou e aprovou o modelo
- [ ] Data de revisão agendada (máximo 90 dias)

---

## EXEMPLO: NOVA SAFRA DIGITAL

**Contexto:** {{num_clientes}} clientes ativos, 8% churn mensal, sem health score definido.

**Modelo sugerido:**

| Dimensão | Peso | Verde | Amarelo | Vermelho |
|----------|------|-------|---------|----------|
| Logins/semana | 30% | ≥4 | 2-3 | ≤1 |
| Módulos ativos | 25% | ≥80% | 50-79% | <50% |
| Tickets/mês | 20% | 0-1 | 2-3 | ≥4 |
| Pagamento | 15% | Em dia | Atraso <15d | Atraso ≥15d |
| Resposta ao CS | 10% | <48h | 48-96h | >96h ou sem resposta |

**Hipótese de churn padrão {{empresa}}:** Restaurantes que não completam o onboarding em 5 dias (cardápio importado + equipe treinada) têm 3x mais chance de churnar nos primeiros 90 dias. O modelo deve pesar fortemente "módulos ativos" no primeiro mês.

---

## OUTPUT ESPERADO

Ao concluir esta task, entregar:
1. Tabela de health score com dimensões, pesos e faixas
2. Resultado do teste retroativo com histórico de churns
3. SLAs de ação documentados por faixa
4. Cronograma de atualização e revisão do modelo
