# CONTEXT.MD — Contexto Empresarial: {{empresa}}
> Última atualização: [preencha a data]
> Responsável pela atualização: Founders + Sistema de Agentes

---

> **Como usar este arquivo:** Este é um exemplo de contexto empresarial preenchido com dados fictícios da "{{empresa}}". Copie este arquivo para `context.md`, substitua todos os dados pelo contexto real da sua empresa e mantenha-o atualizado. Este arquivo é consultado por todos os agentes do sistema.

---

## 1. IDENTIDADE DA EMPRESA

### Dados Fundamentais
- **Nome:** {{empresa}}
- **Mercado:** Brasil
- **Setor:** {{setor}}
- **Estágio:** Pós-PMF, pré-escala. Primeiros clientes enterprise em piloto.
- **Modelo de negócio:** SaaS recorrente mensal + add-ons (módulos opcionais por assinatura)
- **Fundação:** Março de 2024

### Fundadores
- **{{fundador}}** — CTO. Engenheiro de software, 8 anos de experiência. Background em sistemas de gestão para varejo. Lidera produto, tecnologia e infraestrutura.
- **{{cofundador}}** — CEO. Formação em Administração, ex-gerente de operações de rede de restaurantes (80 unidades). Lidera comercial, CS e operações.

### Proposta de Valor
{{empresa}} unifica em uma única plataforma o que restaurantes hoje gerenciam em 4 a 7 ferramentas separadas: cardápio, estoque, fornecedores e delivery. O resultado é menos retrabalho, menos desperdício e mais margem — sem depender de planilha ou de TI.

**Tagline:** "Da cozinha ao caixa, tudo em um lugar."

### Diferencial Competitivo
1. **Integração nativa delivery + estoque:** Pedido que entra no iFood já abate do estoque em tempo real.
2. **Módulo de fornecedores:** Cotação e pedido de reposição direto pela plataforma (diferencial único frente a Saipos/Goomer).
3. **{{produto_secundario}} (em lançamento):** Otimizador de cardápio com IA — sugere itens a promover, retirar ou reposicionar com base em margem, sazonalidade e desperdício.
4. **Foco exclusivo em foodservice:** Ao contrário de ERPs genéricos, toda UX foi desenhada para cozinha.

---

## 2. PRODUTOS & SERVIÇOS

### Produto Principal: {{produto_principal}}
SaaS que unifica gestão de cardápio, controle de estoque, relacionamento com fornecedores e integração com plataformas de delivery.

**Módulos incluídos no plano base:**
- Cardápio Digital: atualização centralizada em todos os canais (iFood, Rappi, cardápio próprio)
- Controle de Estoque: entrada/saída automática por pedido, alertas de ruptura
- Gestão de Fornecedores: cadastro, histórico de preços, pedidos de reposição
- Integração Delivery: iFood, Rappi, 99Food (via API)
- Relatórios Operacionais: CMV, desperdício, giro de estoque, ticket médio

**Planos:**
| Plano | Preço/mês | Perfil |
|-------|-----------|--------|
| Starter | R$1.200 | 1 unidade, até 150 itens no cardápio |
| Pro | R$1.500 | 1 unidade, itens ilimitados + fornecedores |
| Multi-Unidade | R$1.200/unidade | Redes com 2+ unidades (desconto progressivo) |

**Preço médio atual (blended):** R${{ticket_medio}}/restaurante/mês

### Produto Secundário: {{produto_secundario}} (em lançamento comercial)
Add-on de inteligência artificial que analisa vendas, margem de contribuição, sazonalidade e desperdício para recomendar ações no cardápio.

**Funcionalidades:**
- Score de rentabilidade por item (matriz BCG adaptada para foodservice)
- Sugestões de precificação dinâmica por período do dia/semana
- Alertas de itens com alto desperdício e baixa venda
- Simulador de impacto de mudanças no cardápio (MRR do restaurante)

**Preço:** R$500/mês por unidade (add-on sobre o {{produto_principal}})
**Status:** Beta com 3 clientes. Lançamento comercial previsto para Q2 2026.

### Serviços
- **Onboarding Guiado:** Incluso nos planos Pro e Multi-Unidade. Duração atual: 5 dias. Meta: 2 dias.
- **Treinamento Presencial:** Sob demanda para redes (enterprise). Cobrado separado (R$800/dia + deslocamento).

---

## 3. FINANCEIRO

### Situação Atual (Abril 2026)
- **MRR:** R${{mrr}} ({{num_clientes}} restaurantes × R$1.500 médio)
- **ARR:** R$216.000
- **Receita total acumulada (desde fundação):** R$180.000 (10 meses operacionais)

### Custos Mensais (~R$35.000/mês)
| Categoria | Valor/mês |
|-----------|-----------|
| Salários e pró-labore ({{num_pessoas}} pessoas) | R$22.000 |
| Infraestrutura (AWS + serviços cloud) | R$3.500 |
| API Claude (IA) | R$800 |
| Marketing e aquisição (Google Ads) | R$4.500 |
| Ferramentas SaaS (CRM, suporte, analytics) | R$1.200 |
| Contabilidade, jurídico, outros | R$3.000 |
| **Total** | **R$35.000** |

### Burn e Runway
- **Burn líquido mensal:** R$17.000 (custos R$35k − receita R$18k)
- **Caixa atual:** R$140.000
- **Runway:** ~8 meses (até dezembro 2026)
- **Break-even MRR necessário:** R$35.000 (~23 restaurantes ao preço médio de R$1.500)

### Métricas de Unit Economics
- **CAC (Custo de Aquisição de Cliente):** R$2.800
  - Google Ads: R$3.400/cliente
  - Indicação: R$800/cliente
  - Eventos: R$2.200/cliente
  - Blended: R$2.800/cliente
- **LTV (Lifetime Value):** R$27.000
  - Cálculo: R${{ticket_medio}}/mês × 18 meses (vida média atual)
  - Vida média baseada em histórico de 10 meses + projeção
- **LTV/CAC:** 9,6x (saudável; meta SaaS B2B: >3x)
- **Payback Period:** ~1,9 meses

### Churn
- **Churn mensal atual:** 8%
- **Churn anual implícito:** ~65%
- **Principal motivo (pesquisa com churned):** Onboarding longo (42%) + custo percebido alto vs. uso real (31%) + migrou para solução da rede franqueadora (18%)
- **Meta:** Churn < 5% mensal até Q3 2026

### Projeções (Base — sem {{produto_secundario}})
| Período | MRR | Restaurantes | Burn Líquido |
|---------|-----|-------------|-------------|
| Jun 2026 | R$30.000 | 20 | R$5.000 |
| Set 2026 | R$45.000 | 30 | Break-even |
| Dez 2026 | R$60.000 | 40 | +R$25.000 |
| Dez 2026 (com {{produto_secundario}}) | R$74.000 | 40 + 20 add-ons | +R$39.000 |

### Meta 12 Meses
- **MRR-alvo:** R${{meta_mrr}}
- **Restaurantes-alvo:** 100 unidades (incluindo redes multi-unidade)
- **ARR-alvo:** R$1.800.000

---

## 4. COMERCIAL

### Pipeline Atual
- **Leads totais em pipeline:** 85
- **Em negociação ativa:** 23
- **Proposta enviada:** 14
- **Em piloto gratuito (trial):** 4 (sendo 1 rede com 8 unidades)
- **Taxa de conversão lead → cliente:** ~14%
- **Ciclo médio de venda:** 22 dias (restaurante individual) | 45 dias (rede/enterprise)

### Canais de Aquisição
| Canal | % Clientes Atuais | CAC |
|-------|-------------------|-----|
| Google Ads (busca ativa) | 42% | R$3.400 |
| Indicação (clientes existentes) | 35% | R$800 |
| Eventos de foodservice (Fispal, Abrasel) | 23% | R$2.200 |

### Perfil do Cliente Atual (ICP)
- **Segmento primário:** Restaurante independente, 1-3 unidades, faturamento R$80k-R$300k/mês
- **Segmento emergente:** Redes regionais, 4-15 unidades, buscando padronização operacional
- **Decisor principal:** Proprietário (80%) | Sócio-gerente (20%)
- **Dor principal:** "Perco dinheiro porque não sei o que estou gastando em tempo real"
- **Objeção principal:** "Já tentei outros sistemas e minha equipe não adota"

### Primeiro Cliente Enterprise
- **Nome:** Rede "Cantina do Sul" (anonimizado no piloto)
- **Porte:** 8 unidades, R$2,4MM/mês de faturamento
- **Contrato potencial:** R$9.600/mês (8 × R$1.200 plano Multi-Unidade)
- **Status:** Piloto em 2 unidades desde março. Decisão em maio.
- **Risco:** Migração do sistema atual (ERP próprio) requer integração customizada — estimativa 3 semanas de dev.

### Metas Comerciais Q2 2026
- Fechar piloto enterprise (Cantina do Sul) → contrato 12 meses
- Atingir 20 restaurantes ativos até junho
- Lançar programa de indicação formal (meta: 5 novos via indicação/mês)
- Contratar 1 SDR quando atingir break-even

---

## 5. CONCORRENTES

### Mapa Competitivo

| Concorrente | Foco | Preço Médio | Pontos Fracos |
|------------|------|-------------|---------------|
| **Saipos** | PDV + cardápio | R$500-800/mês | Sem gestão de fornecedores; integração delivery limitada |
| **Goomer** | Cardápio digital, delivery próprio | R$300-600/mês | Não controla estoque; sem fornecedores |
| **Orca** | Gestão completa (ERP) | R$800-1.500/mês | UX complexa, onboarding longo, foco em grandes redes |
| **Planilhas (Excel/Sheets)** | "Tudo" | Grátis | Sem integração, sem tempo real, depende de pessoa |

### Posicionamento vs. Concorrentes
- **Vs. Saipos/Goomer:** Mais completo (estoque + fornecedores + delivery integrado), porém mais caro.
- **Vs. Orca:** Mais simples e rápido de adotar (onboarding meta de 2 dias vs. semanas), foco em PMEs.
- **Vs. Planilhas:** ROI claro: 1 ruptura de estoque evitada por mês paga o sistema.

### Ameaças
- iFood e Rappi desenvolvendo ferramentas de gestão nativas para parceiros (risco de curto prazo)
- ERPs genéricos (TOTVS, Omie) adicionando módulos de foodservice (risco de médio prazo)
- Novo entrante com capital para subsidiar adoção (risco especulativo)

---

## 6. PRODUTO & TECNOLOGIA

### Stack Tecnológica
- **Backend:** NestJS (Node.js) + PostgreSQL
- **Frontend:** Next.js (React)
- **Infraestrutura:** AWS (EC2, RDS, S3, CloudFront)
- **IA:** Claude API (Anthropic) — usado no módulo {{produto_secundario}}
- **Integrações:** iFood API, Rappi API, 99Food API
- **Monitoramento:** Sentry, Datadog (básico)
- **CI/CD:** GitHub Actions

### Time de Produto & Tech
- **{{fundador}} (CTO):** Arquitetura, code review, decisões técnicas
- **Rafael Silva (Dev Fullstack):** Features frontend + backend, integrações delivery
- **Ana Oliveira (Dev Backend):** APIs, banco de dados, módulo {{produto_secundario}}

### Situação Atual do Produto
**Estável e em produção:**
- Módulo Cardápio Digital
- Módulo Controle de Estoque
- Integrações iFood e Rappi
- Relatórios operacionais básicos (CMV, giro, ticket médio)

**Em desenvolvimento:**
- {{produto_secundario}} (beta, previsão GA em Q2 2026)
- Integração 99Food (previsão: maio 2026)
- App mobile para operadores de cozinha (roadmap Q3 2026)

**Débito técnico identificado:**
- Sistema de notificações (alertas de estoque) ainda não escalável para múltiplas unidades
- Onboarding manual (processo ainda depende de planilha de configuração interna)

### Roadmap Resumido (próximos 6 meses)
| Prioridade | Feature | Owner | Previsão |
|-----------|---------|-------|----------|
| P0 | {{produto_secundario}} — GA | Ana + Lucas | Mai 2026 |
| P0 | Onboarding self-service (reduzir de 5 para 2 dias) | Rafael + Juliana | Jun 2026 |
| P1 | Integração 99Food | Rafael | Mai 2026 |
| P1 | Portal multi-unidade (dashboard consolidado redes) | Rafael | Jul 2026 |
| P2 | App mobile operador | Time completo | Set 2026 |
| P2 | API pública (integrações parceiros) | Lucas + Ana | Out 2026 |

---

## 7. MARKETING & POSICIONAMENTO

### Posicionamento
**Para:** Donos e gestores de restaurantes independentes e pequenas redes no Brasil
**Que:** Perdem margem e tempo por não ter visibilidade em tempo real do seu negócio
**Nossa solução:** É a plataforma de gestão mais completa e fácil de usar para foodservice
**Diferente de:** ERPs genéricos complexos (como Orca) ou ferramentas parciais (como Saipos e Goomer)
**Porque:** Unifica cardápio, estoque, fornecedores e delivery em um só lugar, com onboarding de 2 dias

### Time de Marketing
- **Pedro Lima (Marketing):** Gestão de Google Ads, produção de conteúdo, eventos, nutrição de leads

### Canais Ativos
| Canal | Objetivo | Status |
|-------|----------|--------|
| Google Ads (Search) | Captação de intenção de compra | Ativo — R$4.500/mês |
| LinkedIn (orgânico) | Autoridade para redes/enterprise | Incipiente — 420 seguidores |
| Instagram (orgânico) | Prova social + cases | Ativo — 1.200 seguidores |
| Email marketing (Brevo) | Nutrição de leads | Ativo — 380 leads, open rate 28% |
| Eventos (Abrasel, Fispal) | Aquisição qualificada | 2-3 eventos/ano |

### Métricas de Marketing
- **Visitantes únicos/mês (site):** 1.800
- **Taxa de conversão visita → lead:** 3,2%
- **Leads gerados/mês:** ~58
- **Custo por lead (CPL):** R$78 (Google Ads)

### Ativos de Conteúdo Existentes
- Blog com 12 artigos (SEO incipiente — tráfego orgânico: 180 visitas/mês)
- 3 cases de clientes documentados (com NPS e resultados)
- Calculadora de CMV (lead magnet — 94 downloads)

### Metas de Marketing Q2 2026
- Dobrar geração de leads orgânicos via SEO (meta: 360 visitas orgânicas/mês)
- Produzir 2 novos cases enterprise (foco em redes)
- Testar canal LinkedIn Ads para segmento enterprise (budget R${{ticket_medio}}/mês)
- Lançar programa de indicação formal com incentivo (crédito em mensalidade)

---

## 8. OKRs (Q2 2026 — Abril a Junho)

### OKR 1: Escalar de 12 para 40 restaurantes
**Por que:** Atingir break-even e validar modelo de escala antes do fim do runway

| Key Result | Baseline | Meta | Status |
|-----------|---------|------|--------|
| KR1.1: Restaurantes ativos pagantes | 12 | 40 | 🔴 Em andamento |
| KR1.2: MRR | R${{mrr}} | R$60.000 | 🔴 Em andamento |
| KR1.3: Pipeline de leads qualificados | 85 | 200 | 🟡 Em andamento |
| KR1.4: Taxa de conversão trial → pago | Não medido | 60% | 🔴 Sem dados |
| KR1.5: Fechar contrato enterprise Cantina do Sul | Piloto | Contrato 12 meses | 🟡 Piloto ativo |

### OKR 2: Lançar {{produto_secundario}} comercialmente
**Por que:** Add-on de R$500/mês eleva ticket médio e melhora retenção (clientes com IA têm churn 30% menor, dado interno beta)

| Key Result | Baseline | Meta | Status |
|-----------|---------|------|--------|
| KR2.1: {{produto_secundario}} em GA (produção estável) | Beta 3 clientes | GA disponível | 🟡 Em desenvolvimento |
| KR2.2: Clientes pagantes {{produto_secundario}} | 0 | 10 | 🔴 Pré-lançamento |
| KR2.3: Receita incremental {{produto_secundario}} | R$0 | R$5.000/mês | 🔴 Pré-lançamento |
| KR2.4: NPS do módulo {{produto_secundario}} | Não medido | >60 | 🔴 Sem dados |

### OKR 3: Preparar a operação para escala
**Por que:** Crescer de 12 para 100 restaurantes com a mesma equipe exige processos escaláveis

| Key Result | Baseline | Meta | Status |
|-----------|---------|------|--------|
| KR3.1: Tempo de onboarding | 5 dias | 2 dias | 🟡 Em redesenho |
| KR3.2: Churn mensal | 8% | <5% | 🔴 Em andamento |
| KR3.3: NPS geral | 52 | >65 | 🟡 Em andamento |
| KR3.4: CSAT onboarding | Não medido | >4,5/5 | 🔴 Sem dados |
| KR3.5: Horas de suporte por cliente/mês | ~3h | <1h | 🔴 Sem dados |

---

## 9. PESSOAS & CULTURA

### Time Atual ({{num_pessoas}} pessoas)

| Pessoa | Papel | Tipo | Foco Principal |
|--------|-------|------|----------------|
| {{fundador}} | CTO / Co-fundador | Sócio | Tecnologia, arquitetura, produto |
| {{cofundador}} | CEO / Co-fundadora | Sócia | Comercial, CS, operações, estratégia |
| Rafael Silva | Desenvolvedor Fullstack | PJ | Frontend, integrações, features |
| Ana Oliveira | Desenvolvedora Backend | PJ | APIs, banco, {{produto_secundario}} |
| Juliana Santos | Customer Success | CLT | Onboarding, retenção, suporte |
| Pedro Lima | Marketing | CLT | Aquisição, conteúdo, eventos |

### Valores Culturais
1. **Foco no restaurateur:** Toda decisão começa com "isso facilita a vida do dono de restaurante?"
2. **Dados antes de opinião:** Nada vai para produção sem métrica de sucesso definida.
3. **Velocidade com qualidade:** Lançar rápido, aprender, iterar. Mas não lançar bugado.
4. **Transparência radical:** Toda a equipe vê MRR, churn e pipeline toda segunda-feira.

### Desafios de Pessoas Atuais
- **Acúmulo de funções:** Marina acumula CEO + vendas + CS. Gargalo conforme cresce.
- **Onboarding dependente de Juliana:** Processo não está documentado nem automatizado.
- **Risco de retenção:** Rafael é sênior e está no mercado — sem plano de retenção formal.

### Próximas Contratações (planejadas)
1. **SDR (Vendas):** Quando atingir break-even (~23 restaurantes). Função: prospecção outbound.
2. **CS Jr.:** Quando atingir 40 restaurantes. Função: suporte nível 1 + onboarding.
3. **Dev Fullstack Sênior:** Quando MRR > R$80k. Função: app mobile + API pública.

---

## 10. PREMISSAS E RESTRIÇÕES

> **Estas premissas são restrições invioláveis. Nenhum agente deve recomendar ações que as violem sem aprovação explícita dos fundadores.**

### Restrições Financeiras
1. **Sem investimento externo no horizonte de 12 meses.** A empresa está em modo bootstrap. Nenhuma recomendação deve pressupor captação de recursos.
2. **Sem novas contratações antes do break-even** (MRR > R$35.000, ~23 restaurantes). Exceção: freelancers pontuais aprovados pelos fundadores.
3. **Budget de marketing limitado a R$6.000/mês** (atual: R$4.500 Google Ads + R$1.500 para testes). Qualquer aumento requer trade-off explícito.
4. **Preço mínimo de R$1.200/mês por unidade.** Não fazer desconto abaixo desse piso, exceto para projetos estratégicos com aprovação da Marina.

### Restrições Operacionais
5. **Foco exclusivo em Brasil** nos próximos 12 meses. Não investir tempo em internacionalização.
6. **Máximo 2 grandes features em paralelo** no time de dev. Não prometer ao cliente o que não está no roadmap dos próximos 60 dias.
7. **Lucas não pode deixar de codar.** Papel de CTO não pode ser 100% gestão — ele é o principal contribuidor técnico. Contratação de dev deve acontecer antes de liberá-lo para gestão full-time.

### Restrições Estratégicas
8. **Não pivotar de produto antes de 40 clientes.** PMF ainda não está 100% validado em escala. Nenhuma mudança de posicionamento radical antes de atingir essa marca.
9. **Clientes enterprise (redes) são oportunidade, não estratégia principal.** O core é restaurantes independentes. Enterprise não pode consumir mais de 30% do tempo de vendas ou desenvolvimento.
10. **Churn acima de 10% é sinal de parada.** Se churn mensal ultrapassar 10% em dois meses consecutivos, todas as iniciativas de crescimento são pausadas para diagnóstico e correção.

### Premissas de Mercado (podem mudar — revisar trimestralmente)
- Mercado total endereçável: ~500.000 restaurantes no Brasil com faturamento > R$50k/mês
- Penetração de sistemas de gestão no segmento PME foodservice: ~18% (dado Abrasel 2024)
- Crescimento do setor delivery: +12% a.a. (IBGE/Abrasel estimativa)
- Sazonalidade: restaurantes têm pico em novembro-dezembro e queda em fevereiro-março
