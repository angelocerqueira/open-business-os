# Checklist: Saúde Financeira
> ID: FIN-CHECK-001
> Agente: CFO Chief
> Cadência: Mensal (junto com fechamento) ou sob demanda via `*health*`

---

## INSTRUÇÕES

Execute este checklist mensalmente ou sempre que houver mudança significativa no negócio. Para cada item: marque ✅ (saudável), ⚠️ (atenção) ou 🔴 (crítico) e adicione contexto onde necessário.

---

## CHECKLIST (10 Itens)

### 1. Burn Rate Calculado
**Critério:** Burn líquido mensal calculado e documentado (receita − custos totais).

- [ ] ✅ Calculado e documentado
- Burn atual: R$___/mês
- Comparado ao mês anterior: R$___ ([+/-]%)
- Status: 🟢 Estável / 🟡 Crescendo / 🔴 Acelerando

**Referência {{empresa}}:** Burn de R$17.000/mês (R$35k custos − R$18k receita)

---

### 2. Runway em Meses
**Critério:** Runway calculado com base no caixa atual e burn líquido atual. Mínimo aceitável: 6 meses.

- [ ] ✅ Calculado
- Caixa atual: R$___
- Runway: ___ meses (até ___/____)
- Status: 🟢 >12 meses / 🟡 6-12 meses / 🔴 <6 meses

**Referência {{empresa}}:** R$140k caixa / R$17k burn = ~8 meses (🟡 Atenção)

**Alerta:** Se runway < 6 meses, escalar imediatamente para @orquestrador e considerar plano de emergência (corte de custos, aceleração de receita, captação).

---

### 3. LTV/CAC Acima de 3x
**Critério:** Ratio de LTV/CAC deve ser >= 3x. Abaixo disso, o modelo de aquisição destrói valor.

- [ ] ✅ Calculado
- LTV atual: R$___
- CAC blended: R$___
- LTV/CAC: ___x
- Status: 🟢 >5x / 🟡 3-5x / 🔴 <3x

**Referência {{empresa}}:** 6,7x conservador (9,6x projetado) — 🟢 Saudável

---

### 4. Margem Bruta Acima de 70%
**Critério:** Para SaaS B2B, margem bruta saudável é >70%. Abaixo de 60% é sinal de problema estrutural.

- [ ] ✅ Calculada
- Receita: R$___
- Custos variáveis (infraestrutura, APIs, CS direto): R$___
- Margem bruta: ___%
- Status: 🟢 >70% / 🟡 60-70% / 🔴 <60%

**Nota:** Custos fixos (salários, escritório) não entram no cálculo de margem bruta.

---

### 5. Churn Mensal Abaixo de 5%
**Critério:** Churn mensal <5% para SaaS SMB. Acima de 5% compromete o crescimento sustentável.

- [ ] ✅ Calculado
- Clientes início do mês: ___
- Clientes churned: ___
- Churn mensal: ___%
- Status: 🟢 <3% / 🟡 3-5% / 🔴 >5%

**Referência {{empresa}}:** 8% (🔴 Crítico — precisa de ação urgente)

**Contexto:** Churn de 8% = perda de ~65% dos clientes em 12 meses. Principal motivo: onboarding longo (42%) + custo percebido alto (31%).

---

### 6. CAC Payback Abaixo de 12 Meses
**Critério:** Tempo para recuperar o CAC deve ser < 12 meses. Acima de 18 meses é risco de cash flow.

- [ ] ✅ Calculado
- CAC: R$___
- Receita líquida/mês/cliente: R$___
- Payback: ___ meses
- Status: 🟢 <6 meses / 🟡 6-12 meses / 🔴 >12 meses

**Referência {{empresa}}:** ~1,9 meses (🟢 Excelente)

---

### 7. MRR com Crescimento Positivo
**Critério:** MRR deve crescer mês a mês. Crescimento de >10%/mês é o alvo para pré-escala.

- [ ] ✅ Calculado
- MRR mês anterior: R$___
- MRR mês atual: R$___
- Crescimento MoM: ___%
- Componentes: New MRR R$___ | Expansion MRR R$___ | Churn MRR -R$___
- Status: 🟢 >10%/mês / 🟡 5-10%/mês / 🔴 <5% ou negativo

---

### 8. Sem Concentração de Receita (Cliente Único > 20%)
**Critério:** Nenhum cliente deve representar mais de 20% do MRR. Alta concentração = risco de churn catastrófico.

- [ ] ✅ Verificado
- Maior cliente: R$___/mês (___% do MRR)
- Top 3 clientes: ___% do MRR
- Status: 🟢 <15% / 🟡 15-25% / 🔴 >25%

**Referência {{empresa}}:** Com {{num_clientes}} clientes a R$1.500, concentração por cliente é ~8,3%. Mas uma rede multi-unidade pode mudar isso.

---

### 9. Custo de Infraestrutura Proporcional ao Crescimento
**Critério:** Custo de infra (AWS, APIs) não deve crescer mais rápido que a receita. Sinal de problema de arquitetura se crescer proporcionalmente.

- [ ] ✅ Verificado
- Custo infra mês: R$___
- Infra como % da receita: ___%
- Tendência vs. mês anterior: Crescendo / Estável / Caindo
- Status: 🟢 <10% da receita / 🟡 10-20% / 🔴 >20%

**Referência {{empresa}}:** R$3.500 infra / R${{mrr}} receita = 19,4% (🟡 Atenção — tende a melhorar com escala)

---

### 10. Projeção de Break-Even Dentro do Runway
**Critério:** Com o crescimento atual, a empresa atinge break-even antes do runway acabar.

- [ ] ✅ Calculado
- Meses para break-even (crescimento atual): ___ meses
- Runway atual: ___ meses
- Margem de segurança: ___ meses
- Status: 🟢 Break-even antes do runway / 🔴 Break-even após esgotamento do runway

**Referência {{empresa}}:**
```
Break-even MRR: R$35.000 (MRR atual: R${{mrr}})
Gap: R$17.000 MRR (+11 restaurantes)
Com crescimento de 10%/mês: break-even em ~6-7 meses
Runway: 8 meses
Margem de segurança: ~1-2 meses (⚠️ apertado)
```

---

## RESULTADO CONSOLIDADO

Após completar os 10 itens:

```
SAÚDE FINANCEIRA — [mês/ano]

Score: [X]/10 itens verdes

🟢 Saudável (sem ação necessária):
  - Item [X]: [resultado]

🟡 Atenção (monitorar):
  - Item [X]: [resultado e ação recomendada]

🔴 Crítico (ação imediata):
  - Item [X]: [resultado e ação urgente]

PRIORIDADE #1 DESTE MÊS: [o único item mais importante para agir]
PRÓXIMA REVISÃO: [data]
```

---

## HISTÓRICO

| Data | Score | Item mais crítico | Ação tomada |
|------|-------|-------------------|-------------|
| [preencher] | [X]/10 | [item] | [ação] |
