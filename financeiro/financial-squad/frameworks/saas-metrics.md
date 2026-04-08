# Framework: Métricas Essenciais SaaS
> ID: FIN-FW-001
> Autor: Damodaran + CFO Chief
> Versão: 1.0

---

## VISÃO GERAL

Toda startup SaaS gera dezenas de números. A maioria é ruído. Este framework identifica as 5 métricas essenciais que determinam se o negócio está saudável, escalável e sustentável — com fórmulas, benchmarks e interpretação específica para empresas em pré-escala como a Nova Safra Digital.

**Princípio central de Damodaran:** "Métricas de vaidade inflamarão o ego do founder. Métricas que importam salvarão o negócio."

---

## AS 5 MÉTRICAS ESSENCIAIS

---

### MÉTRICA 1: MRR (Monthly Recurring Revenue)

**O que é:** A receita previsível e recorrente que a empresa gera mensalmente. O coração do modelo SaaS.

**Fórmula:**
```
MRR = Σ (clientes ativos × ticket mensal de cada plano)

MRR Líquido = MRR inicial
              + New MRR (novos clientes)
              + Expansion MRR (upgrades, add-ons)
              − Churn MRR (cancelamentos)
              − Contraction MRR (downgrades)
```

**Por que decompor o MRR:**
- New MRR alto com Churn MRR alto = empresa em treadmill (cresce e perde ao mesmo tempo)
- Expansion MRR crescendo = sinal de product-market fit mais profundo
- Contraction MRR crescendo = sinal de que clientes estão achando caro ou reduzindo uso

**Benchmarks para pré-escala (SaaS B2B):**
| Estágio | MRR | Crescimento MoM |
|---------|-----|-----------------|
| Pré-PMF | < R$30k | Irregular |
| Pós-PMF, pré-escala | R$30k - R$150k | 10-20%/mês |
| Early scale | R$150k - R$500k | 8-15%/mês |

**Nova Safra (Abril 2026):**
```
MRR: R$18.000
ARR: R$216.000
Status: Pós-PMF, pré-escala (🟡 — precisa acelerar para atingir break-even)
```

---

### MÉTRICA 2: Churn

**O que é:** Taxa de cancelamentos em relação à base ativa. É o "buraco no balde" do SaaS.

**Fórmulas:**
```
Churn de Clientes (%) = Clientes perdidos no período / Clientes no início do período × 100

Churn de Receita (%) = MRR perdido com cancelamentos / MRR inicial × 100

Net Revenue Retention (NRR) = (MRR inicial + Expansion MRR − Churn MRR − Contraction MRR)
                               / MRR inicial × 100
```

**Por que NRR importa mais que Churn:**
- NRR > 100% = mesmo sem novos clientes, a receita cresce (expansão de conta)
- NRR < 100% = mesmo crescendo em novos clientes, base existente está se deteriorando
- NRR ideal para SaaS B2B SMB: >105%

**Benchmarks:**
| Segmento | Churn Mensal Saudável | NRR Alvo |
|----------|----------------------|----------|
| SMB (1-50 funcionários) | < 3-5% | >100% |
| Mid-market (50-500) | < 2% | >105% |
| Enterprise (500+) | < 1% | >110% |

**Nova Safra (Abril 2026):**
```
Churn mensal: 8% 🔴
Churn anual implícito: ~65%
Principais causas:
  42% — Onboarding longo (problema resolvível rapidamente)
  31% — Custo percebido alto vs. uso real (problema de CS/ativação)
  18% — Migrou para sistema da franqueadora (churn estrutural, difícil de reverter)

INTERPRETAÇÃO: O churn de onboarding (42%) é a maior oportunidade.
Se resolver onboarding → churn potencialmente cai para ~4,6% (42% de 8% = 3,4pp a menos)
```

---

### MÉTRICA 3: LTV (Lifetime Value)

**O que é:** O valor total que um cliente gera durante toda sua vida com a empresa.

**Fórmulas:**
```
Vida média do cliente = 1 / Churn mensal (em meses)

LTV básico = Ticket médio mensal × Vida média

LTV descontado = Ticket médio × (1 / (Churn mensal + Taxa de desconto mensal))

LTV líquido = (Ticket − Custo variável/cliente) × Vida média
```

**Por que usar LTV descontado:**
R$1 recebido hoje vale mais que R$1 recebido daqui a 18 meses. O LTV descontado reconhece isso. Para simplificação em análises operacionais, o LTV básico é suficiente.

**Benchmarks:**
```
LTV/Ticket ratio saudável: >12x (ou seja, cliente fica ativo por >12 meses em média)
```

**Nova Safra (Abril 2026):**
```
LTV (com vida média 12,5 meses implícita no churn): R$18.750
LTV (com vida média 18 meses histórica): R$27.000

DIVERGÊNCIA IMPORTANTE:
O churn de 8% implica vida média de 12,5 meses.
O histórico aponta 18 meses (empresa com 10 meses de operação — projeção).
Use R$18.750 para análises conservadoras.
```

---

### MÉTRICA 4: CAC (Customer Acquisition Cost)

**O que é:** Quanto custa adquirir um novo cliente, considerando todos os custos de marketing e vendas.

**Fórmula:**
```
CAC = (Total gasto em marketing + Total gasto em vendas) / Novos clientes adquiridos

CAC por canal = Gasto no canal / Novos clientes adquiridos pelo canal
```

**O que incluir no CAC:**
- Custo de anúncios (Google Ads, etc.)
- Salário/comissão da equipe de vendas
- Custo de eventos (participação + materiais)
- Custo de ferramentas de CRM e automação de vendas
- Custo de criação de conteúdo para aquisição

**O que NÃO incluir no CAC:**
- Salários de produto/engenharia
- Custos de CS (esses são custos de retenção, não aquisição)
- Salários administrativos

**Benchmarks SaaS B2B:**
| CAC Payback | Avaliação |
|-------------|-----------|
| < 6 meses | Excelente — crescimento acelerado é sustentável |
| 6-12 meses | Bom — padrão de mercado |
| 12-18 meses | Aceitável — monitorar cash flow |
| > 18 meses | Problemático — modelo de aquisição caro |

**Nova Safra (Abril 2026):**
```
CAC Google Ads:  R$3.400 (42% dos clientes)
CAC Indicação:   R$800   (35% dos clientes)
CAC Eventos:     R$2.200 (23% dos clientes)
CAC Blended:     R$2.800

OPORTUNIDADE CLARA: Canal de indicação (CAC R$800) é 4,25x mais eficiente que Google Ads.
Aumentar % de aquisição por indicação → reduz CAC blended significativamente.
```

---

### MÉTRICA 5: LTV/CAC

**O que é:** O ratio entre o valor gerado por um cliente ao longo da vida e o custo de adquiri-lo. É a métrica que resume a eficiência do modelo de negócio.

**Fórmula:**
```
LTV/CAC = LTV / CAC blended
```

**Por que é a métrica mais importante:**
- Responde a pergunta: "Para cada real que gasto para adquirir cliente, quantos reais recebo de volta?"
- Conecta crescimento com sustentabilidade
- Abaixo de 3x: o modelo de aquisição está destruindo valor
- Acima de 5x: o modelo justifica aceleração de investimento em crescimento

**Benchmarks:**
| LTV/CAC | Interpretação |
|---------|--------------|
| < 1x | Destruição de capital — cada cliente custa mais do que gera |
| 1x - 3x | Marginal — sustentável mas sem capacidade de crescimento acelerado |
| 3x - 5x | Saudável — modelo funciona, pode crescer com cuidado |
| 5x - 10x | Muito bom — modelo eficiente, crescimento sustentável |
| > 10x | Excelente — mas verificar se CAC está completo ou se LTV está superestimado |

**Nova Safra (Abril 2026):**
```
LTV/CAC conservador (LTV R$18.750): 6,7x  🟢
LTV/CAC projetado (LTV R$27.000):   9,6x  🟢

DIAGNÓSTICO: Modelo economicamente saudável.
O churn de 8% é o maior risco de deterioração desse ratio.
Se churn sobe para 12%: vida média cai para 8,3 meses → LTV = R$12.500 → LTV/CAC = 4,5x
Ainda saudável, mas a trajetória importa.

PRIORIDADE: Reduzir churn para proteger o LTV/CAC.
```

---

## DASHBOARD DE MÉTRICAS (TEMPLATE MENSAL)

```
MÉTRICAS SAAS — Nova Safra Digital — [mês/ano]

MRR: R$___  (vs. mês anterior: [+/-]%)
  New MRR:       +R$___
  Expansion MRR: +R$___
  Churn MRR:     -R$___
  Contraction:   -R$___

Churn mensal: ___%  (meta: <5%)  [🟢/🟡/🔴]
NRR: ___%  (meta: >100%)  [🟢/🟡/🔴]

LTV: R$___  (vida média: ___ meses)
CAC blended: R$___
LTV/CAC: ___x  (benchmark: >3x)  [🟢/🟡/🔴]
Payback: ___ meses  (benchmark: <12 meses)  [🟢/🟡/🔴]

Runway: ___ meses  [🟢/🟡/🔴]
Break-even: [mês/ano estimado]
```

---

## ARMADILHAS COMUNS

1. **LTV calculado sem churn real:** Usar vida média de "benchmark de mercado" em vez da vida média real dos clientes. Sempre calcule LTV com seus dados.

2. **CAC incompleto:** Esquecer de incluir salários da equipe de vendas ou custos de eventos. CAC subestimado → LTV/CAC inflado → decisões erradas de investimento em crescimento.

3. **Churn sem cohort analysis:** Churn médio esconde a realidade. Clientes que churnam no mês 1-3 (onboarding fail) vs. clientes que ficam 12+ meses têm causas raízes completamente diferentes.

4. **MRR sem decomposição:** "MRR cresceu" diz pouco. "MRR cresceu porque New MRR subiu mas Churn MRR também subiu 80%" é um sinal de alarme diferente de "MRR cresceu com churn estável".
