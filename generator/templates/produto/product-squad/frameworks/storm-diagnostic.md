# Framework: STORM Diagnostic
> Criado por: Product Squad — {{empresa}}
> Quando usar: Review de produto, planejamento trimestral, diagnóstico de desalinhamento

---

## O QUE É O STORM

STORM é um framework de diagnóstico estratégico de produto. Ele garante que, antes de qualquer decisão de roadmap, a equipe tenha clareza sobre as cinco dimensões fundamentais que determinam se o produto está no caminho certo.

Usar no início de cada ciclo de planejamento ou quando a equipe sentir que o produto está "perdido".

```
S — Strategy:    Para onde estamos indo?
T — Target:      Quem é o cliente?
O — Opportunity: Quais problemas estamos resolvendo?
R — Risk:        O que pode dar errado?
M — Metrics:     Como medimos sucesso?
```

---

## S — STRATEGY: Para onde estamos indo?

**Pergunta central:** Qual é o outcome do produto para os próximos 90 dias?

### Perguntas de diagnóstico

1. **Qual é o nosso outcome principal este trimestre?**
   O outcome deve ser uma mudança mensurável no comportamento do cliente ou na métrica de negócio — não uma lista de features.

2. **O roadmap atual está alinhado com os OKRs da empresa?**
   Para cada P0 e P1 do roadmap, há um OKR que justifica a prioridade?

3. **Se entregássemos tudo no roadmap e o outcome não mudasse, o que faríamos diferente?**
   Esta pergunta testa se o roadmap está conectado ao resultado ou apenas a outputs.

4. **Onde queremos estar em 12 meses que hoje não somos?**
   Esta é a pergunta de visão de longo prazo que orienta as decisões de hoje.

5. **O que estamos explicitamente escolhendo NÃO fazer este trimestre?**
   Um roadmap sem trade-offs explícitos é um roadmap sem estratégia.

### Aplicação {{empresa}} (Q2 2026)

| Pergunta | Status | Risco |
|---------|--------|-------|
| Outcome Q2 definido? | Sim: escalar de 12 → 40 restaurantes + lançar {{produto_secundario}} | Baixo |
| Roadmap alinhado com OKRs? | Parcialmente — P0s alinhados, P2s sem OKR claro | Médio |
| O que não vamos fazer? | App mobile e API pública adiados para Q3/Q4 | Baixo |

---

## T — TARGET: Quem é o cliente?

**Pergunta central:** Para quem estamos construindo o produto agora?

### Perguntas de diagnóstico

1. **Qual é o segmento primário que o produto serve hoje?**
   Descreva com precisão: tamanho, perfil, dor principal, nível de maturidade digital.

2. **O segmento que paga é o mesmo que usa o produto?**
   Em restaurantes, o decisor (dono) e o usuário (gerente, cozinheiro) são pessoas diferentes. O produto serve bem a ambos?

3. **Qual segmento novo estamos querendo atacar e por que agora?**
   Há evidências de que o produto atual funciona para esse segmento? Ou estamos assumindo?

4. **Quais segmentos estamos ativamente evitando e por quê?**
   Clareza sobre quem não é o cliente protege o foco do roadmap.

5. **O time de produto falou com o segmento-alvo esta semana?**
   Se a resposta for não, as decisões de roadmap têm risco de viés interno.

### Aplicação {{empresa}}

| Segmento | Status | Evidência |
|---------|--------|-----------|
| Restaurante individual, 1-3 unidades | ICP primário validado ({{num_clientes}} clientes) | Alto |
| Redes regionais, 4-15 unidades | ICP emergente, 1 piloto (Cantina do Sul) | Médio |
| Fast food / franquias | Fora do escopo atual | — |
| Bares e cafeterias | Não validado como ICP | Baixo |

**Sinal de atenção:** Antes de fechar o contrato com a Cantina do Sul, validar via entrevistas quais são as dores específicas de multi-unidade que o produto atual não cobre.

---

## O — OPPORTUNITY: Quais problemas estamos resolvendo?

**Pergunta central:** As oportunidades do roadmap vieram de entrevistas com clientes ou de opinião interna?

### Perguntas de diagnóstico

1. **Quantas oportunidades do roadmap atual têm evidência de entrevistas?**
   Meta: 100% das features P0 e P1 devem ter ao menos 3 entrevistas de suporte.

2. **Qual é a oportunidade mais frequente que os clientes mencionam que ainda não está no roadmap?**
   Se existe, por que não está priorizada?

3. **Qual problema do cliente estamos endereçando com o {{produto_secundario}}?**
   "Dono de restaurante não sabe quais itens do cardápio geram mais margem" — essa oportunidade foi confirmada por entrevistas? Com quantos?

4. **O problema de onboarding longo (42% do churn) está sendo endereçado pela causa raiz?**
   Ou estamos tratando o sintoma (demora) sem entender por que o processo é longo?

5. **Há oportunidades que os clientes NÃO mencionam mas os dados mostram?**
   Ex: feature que existe há 6 meses com 0% de adoção — isso é uma oportunidade de UX que nenhum cliente vai reclamar diretamente.

### Aplicação {{empresa}}

| Oportunidade | Fonte | Evidência |
|-------------|-------|-----------|
| Onboarding complexo → churn | Pesquisa churned | 42% dos churns (dado quantitativo) |
| Custo percebido alto vs. uso | Pesquisa churned | 31% dos churns (dado quantitativo) |
| Visibilidade de margem por item | Premissa {{produto_secundario}} | Entrevistas internas (beta 3 clientes) |
| Gestão multi-unidade centralizada | Deal enterprise | 1 piloto (dado fraco — ampliar) |

---

## R — RISK: O que pode dar errado?

**Pergunta central:** Quais suposições do roadmap ainda não foram testadas?

### Perguntas de diagnóstico

1. **Qual é a suposição mais crítica do nosso roadmap que, se falsa, destruiria o plano?**
   Para o {{produto_secundario}}: "Dono de restaurante vai pagar R$500/mês extra por recomendações de cardápio." Isso foi validado?

2. **O que poderia fazer o produto falhar mesmo com roadmap perfeito?**
   Exemplos: adoção pela equipe de cozinha, integração com sistemas da rede franqueadora, qualidade dos dados de estoque.

3. **Qual é o maior risco técnico do trimestre?**
   Cobertura de testes em 45% com escala prevista de 12 → 40 clientes é um risco a quantificar.

4. **Qual concorrente poderia lançar algo que tornaria nosso roadmap irrelevante?**
   iFood e Rappi desenvolvendo ferramentas de gestão nativas — qual seria o impacto se lançassem no Q3?

5. **O que estamos assumindo sobre a Cantina do Sul que ainda não verificamos?**
   A integração com ERP próprio deles — estimativa de 3 semanas de dev. Isso foi validado tecnicamente?

### Aplicação {{empresa}} — Mapa de Riscos Q2

| Risco | Probabilidade | Impacto | Mitigação |
|-------|-------------|---------|-----------|
| {{produto_secundario}} não converte (NPS <60) | Média | Alto | Entrevistar os 3 clientes beta antes do GA |
| Cobertura de testes 45% → bugs em escala | Alta | Alto | Priorizar cobertura antes do mês 3 |
| Cantina do Sul não fecha (integração ERP) | Média | Alto | Spike técnico de 1 semana para validar viabilidade |
| Onboarding self-service não reduz para 2 dias | Média | Médio | Observar os próximos 3 onboardings ao vivo |
| iFood lança ferramenta de gestão nativa | Baixa | Alto | Monitorar, não reagir ainda |

---

## M — METRICS: Como medimos sucesso?

**Pergunta central:** Qual é a North Star Metric do produto e as métricas de suporte?

### Perguntas de diagnóstico

1. **Qual é a North Star Metric do produto?**
   A NSM deve capturar valor entregue ao cliente, não receita diretamente. Precisa ser mensurável e influenciável pelo time de produto.

2. **As métricas que acompanhamos hoje medem uso real ou apenas presença?**
   "Usuários logados esta semana" vs. "pedidos de reposição criados via plataforma" — qual mede valor real?

3. **Qual métrica vai mudar primeiro se o lançamento do {{produto_secundario}} for bem-sucedido?**
   Definir antes de lançar, não depois.

4. **Como medimos a saúde do onboarding hoje?**
   Há dados de onde os clientes abandonam no onboarding? Qual etapa tem maior drop?

5. **O que acontece com o churn quando uma feature nova é adotada?**
   Clientes que usam o módulo de fornecedores ativamente têm churn menor? Esse dado existe?

### Aplicação {{empresa}} — Métricas Recomendadas

| Categoria | Métrica | Status Atual | Meta Q2 |
|----------|---------|-------------|---------|
| North Star | Restaurantes com engajamento semanal (≥3 sessões/semana) | Não medido | Definir baseline |
| Ativação | % clientes completando onboarding em ≤2 dias | Não medido | 70% |
| Retenção | Churn mensal | 8% | 5% |
| Adoção {{produto_secundario}} | % clientes base que ativaram add-on | 0% (pré-GA) | 25% em 30 dias pós-GA |
| Qualidade | Cobertura de testes | 45% | 65% |
| NPS produto | NPS geral | Não medido | >50 |

> **Dado não disponível:** North Star Metric não está formalmente definida no context.md. Recomendação: definir e instrumentar antes do final de abril para ter baseline antes da escala.

---

## COMO USAR O STORM

### Diagnóstico rápido (30 min)
Responda 1-2 perguntas por dimensão. Identifique as dimensões com maior risco ou incerteza.

### Diagnóstico completo (2 horas)
Responda todas as perguntas. Documente respostas e lacunas. Use como base para o planejamento de roadmap.

### Output esperado

```
STORM DIAGNOSTIC — [data]
EMPRESA/PRODUTO: [nome]

S (Strategy): [principais achados — 2-3 bullets]
T (Target): [principais achados — 2-3 bullets]
O (Opportunity): [principais achados — 2-3 bullets]
R (Risk): [principais achados — 2-3 bullets]
M (Metrics): [principais achados — 2-3 bullets]

MAIOR LACUNA IDENTIFICADA: [qual dimensão precisa de atenção imediata]
AÇÃO PRIORITÁRIA: [o que fazer nesta semana para endereçar a maior lacuna]
PRÓXIMO STORM: [quando refazer — recomendado: mensal]
```
