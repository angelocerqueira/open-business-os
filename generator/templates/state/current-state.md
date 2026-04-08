# Estado Atual — {{empresa}}
> Última atualização: 2026-04-01
> Responsável: @orquestrador
> Próxima revisão: 2026-05-01 (health check mensal)

---

## Métricas-Chave

| Métrica | Valor Atual | Meta Q2 | Status |
|---------|------------|---------|--------|
| MRR | R${{mrr}} | R$30.000 | 🟡 60% da meta |
| ARR | R$216.000 | R$360.000 | 🟡 Em progresso |
| Custos mensais | R$35.000 | R$35.000 | 🟢 Estável |
| Burn líquido | R$17.000/mês | R$5.000/mês | 🔴 Acima do alvo |
| Margem | -48% | -17% | 🔴 Negativa |
| Caixa disponível | R$140.000 | — | 🟡 Atenção |
| Runway | ~8 meses | >12 meses | 🔴 Risco médio prazo |
| CAC blended | R$2.800 | <R$2.500 | 🟡 Próximo da meta |
| LTV | R$27.000 | R$30.000 | 🟢 Saudável |
| LTV/CAC | 9,6x | >10x | 🟡 Próximo da meta |
| Payback period | ~1,9 meses | <2 meses | 🟢 Saudável |
| Churn mensal | 8% | <5% | 🔴 Acima da meta |
| Churn anual implícito | ~65% | <46% | 🔴 Crítico |
| NPS | 52 | >60 | 🟡 Médio |
| Clientes ativos | {{num_clientes}} restaurantes | 20 em jun/26 | 🟡 Em progresso |

---

## Pipeline Comercial

| Estágio | Volume |
|---------|--------|
| Leads totais em pipeline | 85 |
| Em qualificação | 35 |
| Demo agendada/realizada | 13 |
| Proposta enviada | 14 |
| Em piloto/trial | 4 (sendo 1 enterprise com 8 unidades) |
| Taxa de conversão lead → cliente | ~14% |
| Ciclo médio (individual) | 22 dias |
| Ciclo médio (enterprise) | 45 dias |

**Destaque — Cantina do Sul (enterprise):**
- 8 unidades em piloto (2 unidades ativas desde março)
- Contrato potencial: R$9.600/mês
- Decisão esperada: maio/2026
- Risco: integração customizada com ERP atual (~3 semanas de dev)

---

## Produto

### Status Atual
| Módulo | Status | Observação |
|--------|--------|------------|
| Cardápio Digital | Produção estável | — |
| Controle de Estoque | Produção estável | Alertas não escaláveis para multi-unidade |
| Gestão de Fornecedores | Produção estável | — |
| Integração iFood | Produção estável | — |
| Integração Rappi | Produção estável | — |
| Relatórios Operacionais | Produção estável | — |
| {{produto_secundario}} | Beta (3 clientes) | GA previsto para maio/2026 |
| Integração 99Food | Em desenvolvimento | Previsão: maio/2026 |
| Onboarding self-service | Em desenvolvimento | Previsão: jun/2026 |

### Roadmap Q2 2026
| Prioridade | Feature | Owner | Previsão | Status |
|-----------|---------|-------|----------|--------|
| P0 | {{produto_secundario}} — GA | Ana + Lucas | Mai/2026 | 🟡 Beta em andamento |
| P0 | Onboarding self-service | Rafael + Juliana | Jun/2026 | 🟡 Em desenvolvimento |
| P1 | Integração 99Food | Rafael | Mai/2026 | 🟡 Em desenvolvimento |
| P1 | Portal multi-unidade | Rafael | Jul/2026 | 🔴 Não iniciado |

---

## Time

| Pessoa | Papel | Foco atual |
|--------|-------|-----------|
| {{fundador}} | CTO | {{produto_secundario}} GA + arquitetura multi-unidade |
| {{cofundador}} | CEO | Piloto Cantina do Sul + programa de indicação |
| Rafael Silva | Dev Fullstack | 99Food + onboarding self-service |
| Ana Oliveira | Dev Backend | {{produto_secundario}} + APIs |
| Pedro Lima | Marketing | Google Ads + conteúdo para lançamento {{produto_secundario}} |
| Juliana Santos | Customer Success | Onboarding clientes + health scores |

---

## OKRs — Status Q2 2026

**Q2 iniciado em abril/2026. Dados preliminares.**

### O1: Atingir 20 restaurantes ativos até junho
| KR | Meta | Atual | Status |
|----|------|-------|--------|
| KR1.1: Fechar piloto Cantina do Sul | Contrato assinado | Em piloto | 🟡 |
| KR1.2: 5 novos clientes individuais/mês | 5/mês | Dado não disponível | 🟡 |
| KR1.3: Lançar programa de indicação | Lançado e ativo | Planejado | 🔴 |

### O2: Reduzir churn de 8% para 5%
| KR | Meta | Atual | Status |
|----|------|-------|--------|
| KR2.1: Onboarding em 2 dias (de 5) | 2 dias | 5 dias | 🔴 |
| KR2.2: Health score para 100% dos clientes | 100% | Parcial | 🟡 |
| KR2.3: NPS ≥ 60 | 60 | 52 | 🟡 |

### O3: Lançar {{produto_secundario}} em GA
| KR | Meta | Atual | Status |
|----|------|-------|--------|
| KR3.1: GA em maio/2026 | Mai/2026 | Em beta | 🟡 |
| KR3.2: 5 clientes pagantes no primeiro mês | 5 | 0 (ainda beta) | 🟡 |
| KR3.3: NPS do produto ≥ 8 | 8 | Dado não disponível | 🟡 |

---

## Decisões Recentes

| Decisão | Data | Arquivo | Impacto |
|---------|------|---------|---------|
| Integrar com iFood antes de Rappi/99Food | 2026-01-15 | `decisions/2026-01-15-escolha-plataforma-delivery.md` | Prioridade de desenvolvimento confirmada |
| Aumentar ticket para R$1.500 com módulo de fornecedores | 2026-02-01 | `decisions/2026-02-01-pricing-v2-cardapio-digital.md` | MRR atual baseado nesse preço |

---

## Alertas Ativos

| Alerta | Severidade | Owner | Prazo |
|--------|-----------|-------|-------|
| Churn 8% > meta 5% | 🔴 Crítico | @customer-success + @produto | Q2 2026 |
| Onboarding médio 5 dias (meta 2 dias) | 🔴 Alto | @produto + @gestao | Jun 2026 |
| Runway 8 meses com burn negativo | 🟡 Médio | @financeiro + @orquestrador | Dez 2026 |
| Piloto Cantina do Sul com risco de integração | 🟡 Médio | CTO (Lucas) | Mai 2026 |
| Programa de indicação não lançado | 🟡 Médio | {{cofundador}} | Q2 2026 |

---

## Escalações Abertas

- Nenhuma escalação cross-área aberta no momento.

---

## Última Sessão Registrada

- **Data:** 2026-03-01
- **Tema:** Review de pipeline trimestral
- **Arquivo:** `state/sessions/2026-03-01-review-pipeline-trimestral.md`
- **Principais decisões:** Foco em redes/multi-unidade, implementar programa de indicação, meta de 5 novos/mês
