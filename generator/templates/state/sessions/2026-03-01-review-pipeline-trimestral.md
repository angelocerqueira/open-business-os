# Session Log: Review de Pipeline Trimestral
> Data: 2026-03-01
> Duração: ~90 minutos
> Facilitador: @orquestrador

---

## Contexto

| Campo | Detalhe |
|-------|---------|
| **Iniciado por** | {{cofundador}} (CEO) |
| **Motivo** | Fechamento do Q1 2026 — revisar pipeline, avaliar se estamos no ritmo para bater as metas de crescimento |
| **Agentes ativados** | @comercial, @financeiro, @orquestrador |
| **Sessão anterior** | Não há registro formal anterior (primeira sessão documentada) |
| **Dados consultados** | Clint CRM (pipeline), financeiro (MRR, custos), context.example.md |

---

## Perguntas Trabalhadas

### 1. "Como está o pipeline?"

**Análise @comercial:**

Pipeline atual: {{num_leads}} leads, 23 em negociação ativa, 14 propostas enviadas, 4 em piloto (incluindo Cantina do Sul com 8 unidades).

Taxa de conversão lead → cliente: ~14%. Abaixo do benchmark SaaS B2B (15–20%) mas aceitável para estágio atual.

Gargalo identificado: etapa de "proposta enviada" tem taxa de conversão mais baixa do funil (~35% para fechamento). Clientes recebem proposta e somem — falta follow-up estruturado.

Top 3 motivos de perda registrados no trimestre:
1. Preço percebido alto (42%) — "já gasto R$500 no Saipos, não sei se vale R$1.500"
2. Não era prioridade agora (31%) — sazonalidade (restaurante em baixa temporada)
3. Falta de funcionalidade específica (27%) — principalmente 99Food (não integrado)

**Análise @financeiro:**

MRR Q1: cresceu de R$12.000 (janeiro) para R${{mrr}} (março). Net New MRR médio de R$2.000/mês.

Ao ritmo atual, atingir R$30.000 MRR em junho requer acelerar para R$4.000 Net New MRR/mês — o dobro do ritmo atual.

O pipeline atual de 23 em negociação, com taxa de 14% e ticket médio R$1.500, gera aproximadamente 3,2 fechamentos/mês. Precisamos de pelo menos 5.

### 2. "Conseguimos bater a meta de 5 novos/mês?"

**Análise @comercial:**

Média Q1: 3–4 fechamentos/mês. Meta de 5 não foi atingida.

Alavancas para dobrar o número:
- **Canal de indicação:** Atualmente informal (clientes indicam sem incentivo). Estruturar programa formal pode dobrar o canal (de ~35% para ~50% dos fechamentos).
- **Follow-up estruturado:** Implementar sequência de follow-up para "propostas enviadas" — hoje esse estágio fica 7–10 dias sem contato.
- **Qualificação mais rígida:** Focar energia em leads A (score MEDDIC >70), reduzir tempo em leads C.

**Confiança:** 🟡 Média — é possível atingir 5/mês com programa de indicação + follow-up, mas requer execução consistente.

### 3. "Qual o impacto do piloto enterprise (Cantina do Sul)?"

**Análise @financeiro:**

Cenário se Cantina do Sul fechar:
- +R$9.600/mês de MRR (8 unidades × R$1.200)
- MRR saltaria de R${{mrr}} para R$27.600 (+53% em um único cliente)
- Runway se estenderia de 8 para ~11 meses (burn cai de R$17k para R$7,4k/mês)

Cenário se Cantina do Sul não fechar:
- Pressão dobrada sobre pipeline individual para compensar
- Recomendação: não depender desse deal para metas de Q2 — construir pipeline independente

Risco técnico identificado (CTO): integração customizada com ERP atual da Cantina pode exigir 3 semanas de dev do Lucas, reduzindo capacidade de desenvolvimento do {{produto_secundario}}. Potencial conflito de recursos.

**Confiança:** 🟢 Alta — números são diretos; o risco é o de sempre com enterprise: concentração.

---

## Decisões Tomadas

| # | Decisão | Tipo | Owner | Prazo |
|---|---------|------|-------|-------|
| 1 | Focar aquisição em redes e multi-unidade, não só restaurantes individuais | Estratégica | Marina (CEO) | Q2 2026 |
| 2 | Implementar programa de indicação formal (bônus ou crédito por indicação que converte) | Tática | Marina + Pedro | Abril/2026 |
| 3 | Meta operacional de 5 novos clientes/mês com mix: 3 individuais + 2 indicações | Operacional | @comercial | Mensal |

**Decisão 1 — Racional:** Cantina do Sul mostrou que 1 deal enterprise vale 8 individuais. Redes buscam padronização, têm budget, e o ticket médio é maior. O módulo Portal Multi-Unidade (roadmap Q1 P1) se torna prioridade de produto.

**Decisão 2 — Racional:** CAC de indicação é R$800 vs. R$3.400 do Google Ads. Um programa formal com incentivo claro (ex: 1 mês grátis para quem indicar cliente que fecha) pode estruturar o canal mais eficiente da empresa.

**Decisão 3 — Racional:** 5 fechamentos/mês é o número mínimo para atingir 20 restaurantes até junho. Com mix de canais, é realista mas exige consistência.

---

## Outputs Gerados

| Output | Descrição | Arquivo |
|--------|-----------|---------|
| Pipeline dashboard | Visão consolidada do funil com taxas de conversão por etapa | Não arquivado (análise oral) |
| Plano do programa de indicação | Estrutura básica: critério, incentivo, tracking | A criar em `comercial/` |

---

## Ações para Próxima Sessão

| # | Ação | Owner | Prazo | Dependência |
|---|------|-------|-------|-------------|
| 1 | Estruturar e lançar programa de indicação (definir incentivo, criar landing page interna, comunicar para base de {{num_clientes}} clientes) | {{cofundador}} + Pedro Lima | 2026-04-15 | Budget aprovado (R$0 se for crédito no sistema) |
| 2 | Implementar sequência de follow-up no CRM para deals em "proposta enviada" (mínimo 3 toques em 10 dias) | {{cofundador}} | 2026-04-01 | — |
| 3 | Definir critério de decisão para o piloto Cantina do Sul: o que precisamos entregar para eles fecharem? | Lucas + Marina | 2026-04-10 | Reunião com stakeholder da Cantina |

---

## Alertas Identificados na Sessão

- **Conflito de recursos identificado:** Integração customizada para Cantina do Sul (3 semanas dev Lucas) vs. prazo do {{produto_secundario}} GA (maio). Se Lucas for para Cantina em abril, {{produto_secundario}} pode atrasar. Decisão pendente: priorizar.

⚡ **ESCALAÇÃO:** @produto precisa avaliar se é possível fazer a integração da Cantina sem bloquear o roadmap do {{produto_secundario}}. Se não for possível, levar ao @orquestrador para decisão de prioridade de recursos.

---

## Notas da Sessão

- Primeira sessão formal documentada. Sistema de agentes em fase inicial.
- Dados de pipeline foram coletados manualmente (CRM sem relatório automático ainda).
- Próxima sessão sugerida: health check de abril (primeiro dia útil de abril) seguindo WF-BIZ-02.
