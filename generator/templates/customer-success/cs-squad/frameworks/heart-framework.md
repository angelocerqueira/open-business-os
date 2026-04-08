# FRAMEWORK: HEART — Customer Success Diagnostic
> Arquivo: `frameworks/heart-framework.md`
> Criado por: CS Strategist (adaptado para {{empresa}})
> Versão: 1.0

---

## O QUE É O HEART FRAMEWORK

HEART é um framework de diagnóstico de Customer Success que avalia a saúde da base de clientes em cinco dimensões complementares. Cada dimensão captura um aspecto diferente do relacionamento entre o cliente e o produto.

**Objetivo:** Ter uma visão holística e acionável do estado da base, permitindo priorizar intervenções e identificar oportunidades de expansão.

---

## AS 5 DIMENSÕES

### H — Health (Saúde do Produto)
> "O cliente está usando o produto de forma que indica que está extraindo valor?"

**Definição:** Mede a intensidade e qualidade do uso do produto. Clientes saudáveis usam o produto com frequência e profundidade.

| Métrica | Como medir | Benchmark ({{empresa}}) |
|---------|-----------|------------------------|
| Logins/semana por usuário ativo | Analytics do produto | ≥4 logins = saudável |
| Módulos ativos / total disponível | % de features em uso | ≥80% = saudável |
| Tickets de suporte (volume) | CRM de suporte | ≤1/mês = saudável |
| Tickets de suporte (severidade) | CRM de suporte | Nenhum P0/P1 = saudável |

**Sinal de risco:** Cliente que usava diariamente e passou a logar 1x/semana. Queda de uso é o primeiro sinal de churn.

**Ação:** Outreach proativo com "notamos que você não usou [feature X] esta semana — posso ajudar?"

---

### E — Engagement (Engajamento com CS e Produto)
> "O cliente está engajado com nossa equipe e com as novidades do produto?"

**Definição:** Mede a qualidade do relacionamento — tanto com o produto (adoção de novas features) quanto com o CS (participação em check-ins, respostas a e-mails).

| Métrica | Como medir | Benchmark ({{empresa}}) |
|---------|-----------|------------------------|
| Taxa de resposta a e-mails de CS | CRM / e-mail | Responde em <48h = saudável |
| Participação em QBRs | Calendário CS | ≥1 QBR/trimestre = saudável |
| Adoção de novas features após release | Analytics | Usa em <30 dias = engajado |
| Abertura de comunicações (newsletter, release notes) | E-mail analytics | >30% open rate = engajado |

**Sinal de risco:** Cliente que para de responder a e-mails. Silêncio é o precursor de churn silencioso.

**Ação:** Mude o canal (WhatsApp em vez de e-mail). Se o founder conhece o dono do restaurante, contato pessoal.

---

### A — Activation (Ativação e Time-to-Value)
> "O cliente chegou ao primeiro momento de valor dentro do prazo esperado?"

**Definição:** Mede a velocidade e completude do onboarding. Clientes que demoram a ativar têm 3x mais chance de churnar nos primeiros 90 dias.

| Métrica | Como medir | Benchmark ({{empresa}}) |
|---------|-----------|------------------------|
| Dias até go-live | Data assinatura vs. data primeiro pedido real | ≤5 dias = saudável |
| Dias até first value (primeiro relatório) | Data go-live vs. primeiro relatório gerado | ≤7 dias = saudável |
| Completude do onboarding | % de etapas do checklist concluídas | 100% = saudável |
| Autonomia operacional | Responsável usa sem apoio do CS? | Sim = saudável |

**Sinal de risco:** Cliente ainda sem go-live no Dia 7. Onboarding incompleto após 10 dias é churn garantido em 60 dias.

**Ação:** Reunião de diagnóstico imediata. Identificar bloqueio real (técnico, cultural, falta de tempo do responsável).

---

### R — Revenue (Saúde Financeira e Expansão)
> "O cliente está em dia financeiramente e tem perfil para expandir?"

**Definição:** Mede a saúde financeira do relacionamento e o potencial de crescimento de receita dentro da conta.

| Métrica | Como medir | Benchmark ({{empresa}}) |
|---------|-----------|------------------------|
| Status de pagamento | Sistema financeiro | Em dia = saudável |
| Dias de atraso | Sistema financeiro | 0 dias = saudável |
| Módulos adicionais contratados | CRM | Quanto mais, mais expandido = saudável |
| Perfil de upsell ({{produto_secundario}}) | Uso de features de relatório | Usa relatórios frequentemente = candidato |
| Número de unidades | CRM | Cresceu unidades = candidato Multi-Unidade |

**Sinal de risco:** Pagamento em atraso por 15+ dias combinado com queda de uso = churn iminente.

**Ação:** CS e financeiro em conjunto. Entender se é problema de fluxo de caixa do restaurante (conjuntural) ou insatisfação com o produto (estrutural).

---

### T — Trust (Confiança e Advocacia)
> "O cliente confia na empresa e recomendaria para outros?"

**Definição:** Mede a qualidade do relacionamento emocional e a disposição do cliente em ser um advogado da marca.

| Métrica | Como medir | Benchmark ({{empresa}}) |
|---------|-----------|------------------------|
| NPS | Pesquisa trimestral | ≥50 = saudável (meta: ≥65) |
| Indicações realizadas | CRM | ≥1 indicação = advogado |
| Case study / depoimento | Histórico de marketing | Aceitou = altamente confiante |
| Renovação antecipada | CRM | Renovou antes do vencimento = saudável |
| Tempo como cliente | CRM | >12 meses = relacionamento consolidado |

**Sinal de risco:** NPS <20 (detrator) combinado com nenhuma indicação em 6+ meses.

**Ação:** Conversa aberta de feedback. Entender a causa raiz. NPS baixo sem ação fecha a porta da renovação.

---

## DIAGNÓSTICO HEART CONSOLIDADO

Para cada cliente, calcular score HEART:

| Dimensão | Peso | Score (0-100) | Score Ponderado |
|----------|------|---------------|-----------------|
| Health | 30% | [X] | [X × 0,30] |
| Engagement | 20% | [X] | [X × 0,20] |
| Activation | 20% | [X] | [X × 0,20] |
| Revenue | 20% | [X] | [X × 0,20] |
| Trust | 10% | [X] | [X × 0,10] |
| **Total** | **100%** | — | **[soma]** |

**Interpretação:**
| Score Total | Status | Frequência de Check-in | Próxima Ação |
|-------------|--------|------------------------|--------------|
| 76-100 | Verde — Saudável | Mensal | Conversa de expansão |
| 51-75 | Amarelo — Atenção | Quinzenal | Identificar dimensão em queda, intervenção direcionada |
| 26-50 | Vermelho — Risco | Semanal | Plano de salvamento, envolver founder |
| 0-25 | Crítico | 48h | Ligação imediata, proposta de valor clara |

---

## COMO USAR O HEART NO DIAGNÓSTICO COMPLETO (`*cs*`)

1. Calcular score HEART para todos os clientes ativos
2. Listar clientes por status (Crítico → Vermelho → Amarelo → Verde)
3. Identificar a dimensão mais fraca de cada cliente em risco
4. Definir intervenção específica por dimensão
5. Definir responsável e prazo para cada intervenção
6. Agendar próxima revisão HEART (recomendado: mensal)

---

## EXEMPLO: BASE NOVA SAFRA DIGITAL

Com {{num_clientes}} clientes e 8% churn mensal (~1 cliente/mês):

Hipótese de distribuição típica para base em early stage:
- 4-5 clientes Verde (consolidados, usando bem)
- 4-5 clientes Amarelo (em adoção, algum risco)
- 2-3 clientes Vermelho/Crítico (risco de churn próximo)

**Ação prioritária:** Identificar os Vermelhos antes que cancelem. Com NPS 52, há clientes passivos (score 7-8) que podem se tornar detratores com qualquer fricção operacional.
