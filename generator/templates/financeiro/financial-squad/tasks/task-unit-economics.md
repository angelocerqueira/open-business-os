# TASK: Calcular Unit Economics
> ID: FIN-TASK-001
> Agente principal: @damodaran (análise) + CFO Chief (síntese)
> Duração estimada: 30-60 minutos
> Cadência recomendada: Mensal ou quando houver mudança significativa em CAC, churn ou ticket

---

## OBJETIVO

Calcular e interpretar os unit economics da {{empresa}}: CAC, LTV, LTV/CAC, payback period e margem de contribuição por cliente. Identificar tendências e recomendar ações.

---

## INPUTS NECESSÁRIOS

Antes de iniciar, coletar os seguintes dados do `context.md`:

| Dado | Fonte | Exemplo (Abril 2026) |
|------|-------|---------------------|
| Custo total de marketing/mês | context.md seção 3 | R$4.500 |
| Novos clientes adquiridos no mês | context.md seção 4 | [verificar] |
| Custo por canal (Ads, eventos, outros) | context.md seção 4 | conforme canal |
| Ticket médio atual | context.md seção 3 | R${{ticket_medio}}/mês |
| Clientes churned no período | context.md seção 3 | 8%/mês |
| Custos variáveis por cliente/mês | context.md seção 3 | [infraestrutura, suporte, CS] |

---

## PROCEDIMENTO

### Passo 1: Calcular CAC por Canal

**Fórmula:**
```
CAC = Total gasto no canal no período / Novos clientes adquiridos pelo canal
```

**Cálculo:**
```
CAC Google Ads    = R$[custo Google Ads] / [clientes via Google Ads]
CAC Indicação     = R$[custo programa indicação] / [clientes via indicação]
CAC Eventos       = R$[custo eventos] / [clientes via eventos]
CAC Blended       = Total investido em aquisição / Total novos clientes
```

**Exemplo com dados {{empresa}} (Abril 2026):**
```
CAC Google Ads    = ~R$3.400/cliente (dado context.md)
CAC Indicação     = ~R$800/cliente (dado context.md)
CAC Eventos       = ~R$2.200/cliente (dado context.md)
CAC Blended       = R$2.800/cliente (dado context.md)
```

**Verificação:** Se o CAC blended não bate com os dados por canal, revisar mix de canais e pesos.

---

### Passo 2: Calcular LTV

**Fórmula:**
```
LTV = Ticket médio mensal × Vida média do cliente (meses)
Vida média = 1 / Taxa de churn mensal
```

**Cálculo:**
```
Vida média = 1 / [churn mensal] meses
LTV bruto = R$[ticket médio] × [vida média]
LTV líquido = (R$[ticket] − R$[custo variável/cliente]) × [vida média]
```

**Exemplo com dados {{empresa}} (Abril 2026):**
```
Churn mensal: 8%
Vida média: 1 / 0,08 = 12,5 meses

⚠️ ATENÇÃO: O context.md usa vida média de 18 meses (baseado em histórico projetado).
            A fórmula matemática com churn de 8% implica 12,5 meses.
            Use a vida média matematicamente correta para análise conservadora.

LTV (vida média histórica/projetada): R$1.500 × 18 = R$27.000
LTV (vida média implícita no churn): R$1.500 × 12,5 = R$18.750
```

**Nota importante:** A divergência entre as duas abordagens é um sinal de alerta. Acompanhe o churn e atualize a vida média conforme o histórico real acumula.

---

### Passo 3: Calcular LTV/CAC

**Fórmula:**
```
LTV/CAC = LTV / CAC blended
```

**Cálculo:**
```
LTV/CAC (conservador) = R$18.750 / R$2.800 = 6,7x
LTV/CAC (projetado)   = R$27.000 / R$2.800 = 9,6x
```

**Benchmarks:**
| Resultado | Interpretação |
|-----------|--------------|
| < 1x | Destruição de valor — cada cliente custa mais do que gera |
| 1x – 3x | Negócio marginal — sustentável mas sem gordura |
| 3x – 5x | Saudável — padrão mínimo para SaaS B2B |
| 5x – 10x | Muito bom — expansão justificada |
| > 10x | Excelente — mas verificar se CAC está subestimado |

---

### Passo 4: Calcular Payback Period

**Fórmula:**
```
Payback Period = CAC / (Ticket médio − Custo variável mensal por cliente)
```

**Cálculo:**
```
Payback = R$2.800 / (R$1.500 − R$[custo variável/cliente])

Exemplo sem custos variáveis isolados:
Payback simplificado = R$2.800 / R$1.500 = ~1,9 meses
```

**Benchmarks:**
| Resultado | Interpretação |
|-----------|--------------|
| < 6 meses | Excelente — capital de giro eficiente |
| 6-12 meses | Bom — padrão para SaaS B2B saudável |
| 12-18 meses | Aceitável — mas monitorar cash flow de aquisição |
| > 18 meses | Risco — precisa de funding ou ajuste de CAC |

---

### Passo 5: Calcular Margem de Contribuição por Cliente

**Fórmula:**
```
Margem de contribuição = Ticket − Custos variáveis diretos por cliente
Margem % = (Ticket − Custos variáveis) / Ticket × 100
```

**Custos variáveis por cliente ({{empresa}} — estimativa):**
```
Infraestrutura proporcional (AWS): R$[X]/cliente/mês
API Claude ({{produto_secundario}}, se ativo):    R$[X]/cliente/mês
Suporte/CS (tempo proporcional):   R$[X]/cliente/mês
Total custos variáveis:            R$[X]/cliente/mês
```

**Margem:**
```
Margem bruta/cliente = R$1.500 − R$[custos variáveis]
Margem bruta % = [X]%
Meta SaaS B2B saudável: >70%
```

---

## OUTPUT ESPERADO

```
UNIT ECONOMICS — {{empresa}} — [mês/ano]

MÉTRICAS CALCULADAS:
  CAC Google Ads:     R$3.400  (42% dos clientes)
  CAC Indicação:      R$800    (35% dos clientes)
  CAC Eventos:        R$2.200  (23% dos clientes)
  CAC Blended:        R$2.800

  LTV (conservador):  R$18.750  (churn 8% → vida média 12,5 meses)
  LTV (projetado):    R$27.000  (vida média 18 meses histórico)
  LTV/CAC:            6,7x – 9,6x  🟢

  Payback Period:     ~1,9 meses  🟢
  Margem bruta/cli:   R$[X]/mês ([X]%)

DIAGNÓSTICO:
  [Resumo de 2-3 linhas sobre saúde dos unit economics]

TENDÊNCIA:
  [O que melhorou ou piorou vs. mês anterior]

AÇÃO PRIORITÁRIA:
  [1 ação específica para melhorar o principal número problemático]

PRÓXIMA REVISÃO: [data]
```

---

## CHECKLIST DE QUALIDADE

Antes de entregar o output, verificar:

- [ ] CAC calculado separadamente por canal (não só blended)
- [ ] LTV calculado tanto com vida média histórica quanto com vida média implícita no churn
- [ ] LTV/CAC comparado ao benchmark (mínimo 3x)
- [ ] Payback Period calculado
- [ ] Divergência entre vida média histórica e implícita foi comentada (se >20% de diferença)
- [ ] Output inclui diagnóstico e ação prioritária (não só números)
- [ ] Dados rastreados até a fonte (context.md ou dado fornecido pelo usuário)
