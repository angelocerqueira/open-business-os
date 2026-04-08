# WF-BIZ-03: Lançamento de Produto
> Workflow cross-área | One-time (por lançamento) | Coordenado pelo @orquestrador

---

## Identificação

| Campo | Valor |
|-------|-------|
| **ID** | WF-BIZ-03 |
| **Nome** | Lançamento de Produto |
| **Tipo** | One-time (por lançamento) |
| **Dono** | @orquestrador |
| **Áreas envolvidas** | @produto, @marketing, @financeiro, @comercial, @customer-success |
| **Duração estimada** | 6–10 semanas (da decisão ao go-live) |
| **Exemplo em andamento** | {{produto_secundario}} — lançamento comercial Q2 2026 |

---

## Quando Usar

- Novo produto ou módulo chegando ao GA (General Availability)
- Add-on sendo adicionado ao portfólio com precificação própria
- Atualização major que muda proposta de valor e exige reposicionamento comercial
- Lançamento de integração estratégica (ex: nova plataforma de delivery)

---

## Pré-requisitos

- Feature/produto com status de produto mínimo validado (pelo menos 3 clientes em beta)
- Decisão documentada em `/decisions/` de que o produto está pronto para lançamento
- Budget de marketing aprovado (mesmo que pequeno)
- Time de CS preparado para suportar onboarding do novo produto

---

## Fases do Workflow

### Fase 1: Discovery e Validação
**Agente:** @produto
**Duração estimada:** 1–2 semanas

**Tarefas referenciadas:**
- `produto/tasks/opportunity-validation.md`
- `produto/tasks/mvp-definition.md`
- `produto/tasks/beta-review.md`

**Procedimento:**
1. Revisar aprendizados do beta:
   - Quais funcionalidades foram mais usadas?
   - Quais problemas os clientes beta resolveram com o produto?
   - Quais bugs críticos ainda existem?
   - NPS específico do produto beta
2. Definir o que está in-scope para o GA (o que NÃO lança junto também importa)
3. Validar readiness técnica:
   - Performance em escala (>20 clientes simultâneos)
   - Documentação de suporte básica pronta
   - Plano de rollback se houver incidente
4. Critério de go/no-go para avançar

**Output esperado:**
- Go/no-go documentado
- Feature list do GA (confirmado e negado)
- Top 3 aprendizados do beta com implicações para posicionamento
- Data alvo de go-live confirmada

**Critério de avanço:** Go aprovado pelo CTO + CEO

---

### Fase 2: Posicionamento e Conteúdo
**Agente:** @marketing
**Duração estimada:** 1–2 semanas (paralelo à Fase 1 se go-go provável)

**Tarefas referenciadas:**
- `marketing/tasks/posicionamento-produto.md`
- `marketing/tasks/landing-page.md`
- `marketing/tasks/plano-conteudo-lancamento.md`

**Procedimento:**
1. Desenvolver messaging do produto:
   - Para quem é? (segmento específico dentro do ICP)
   - Qual a dor que resolve? (uma frase simples, sem jargão)
   - Qual o resultado tangível em 30 dias?
   - Por que é diferente do que o cliente já faz hoje?
2. Criar landing page ou seção no site:
   - Hero com benefício claro (não feature)
   - 3 use cases com números reais (usar dados do beta)
   - CTA específico para o produto
3. Montar plano de conteúdo de lançamento (mínimo 2 semanas antes do go-live):
   - Semana -2: teaser de bastidores (build in public)
   - Semana -1: caso de uso + resultado do beta
   - Dia 0: anúncio oficial com demo em vídeo
   - Semana +1: tutorial, FAQ, cases

**Output esperado:**
- Documento de posicionamento (1 página)
- Landing page ao ar ou pronta para publicar
- Calendário de conteúdo pré e pós-lançamento
- E-mail de anúncio para base atual (clientes + leads)

**Exemplo — {{produto_secundario}}:**
- Para: proprietários de restaurantes que perdem margem sem saber por quê
- Dor: "Não sei quais itens do cardápio estão me fazendo perder dinheiro"
- Resultado: "Identifique em 10 minutos quais itens cortar, promover ou reposicionar"
- Diferencial: "Usa seus dados reais de vendas e estoque — não média de mercado"

---

### Fase 3: Pricing e Packaging
**Agente:** @financeiro
**Duração estimada:** 3–5 dias

**Tarefas referenciadas:**
- `financeiro/tasks/pricing-model.md`
- `financeiro/tasks/packaging-analysis.md`

**Procedimento:**
1. Modelar opções de precificação:
   - Add-on mensal por unidade
   - Incluído em plano superior (upsell de plano)
   - Preço por uso (por análise gerada)
2. Analisar impacto no MRR para cada cenário (com premissas de adoção)
3. Definir política de clientes beta:
   - Mantêm acesso gratuito? Por quanto tempo?
   - Desconto de early adopter?
4. Definir preço final e condições de lançamento
5. Calcular impacto no break-even se adoção for de 30%, 50%, 70% da base

**Output esperado:**
- Decisão de pricing documentada em `/decisions/`
- Modelo financeiro com cenários de adoção
- Política para clientes beta definida e comunicada

**Exemplo — {{produto_secundario}}:**
- Preço base: R$500/mês por unidade (add-on)
- Clientes beta: 3 meses de graça, depois preço cheio
- Cenário base (50% adoção em 6 meses): +R$9.000 MRR (18 unidades × R$500)

---

### Fase 4: Playbook Comercial
**Agente:** @comercial
**Duração estimada:** 3–5 dias

**Tarefas referenciadas:**
- `comercial/tasks/objection-map-produto.md`
- `comercial/tasks/demo-script-produto.md`
- `comercial/tasks/upsell-playbook.md`

**Procedimento:**
1. Criar script de demo do novo produto (máx. 15 minutos):
   - Contexto do problema (30 seg)
   - Demo hands-on com dados reais (10 min)
   - ROI calculado ao vivo (3 min)
   - Próximo passo (2 min)
2. Mapear objeções esperadas e respostas:
   - "Já tenho planilha pra isso" → mostrar quanto tempo leva vs. automático
   - "É mais um custo" → calcular em quantos dias paga
   - "Minha equipe não vai usar" → mostrar simplicidade da interface
3. Definir segmentação da base para upsell:
   - Clientes Pro com mais de 3 meses (maior LTV esperado)
   - Clientes com alto uso do módulo de cardápio (maior fit)
   - Excluir clientes em risco de churn (não empurrar upsell se saúde baixa)
4. Treinar time no produto antes do lançamento

**Output esperado:**
- Demo script aprovado e praticado
- Mapa de objeções preenchido
- Lista de clientes para upsell (ordenada por prioridade)
- Script de e-mail/WhatsApp para abordagem de upsell

---

### Fase 5: CS Readiness
**Agente:** @customer-success
**Duração estimada:** 3–5 dias

**Tarefas referenciadas:**
- `customer-success/tasks/onboarding-plan.md`
- `customer-success/tasks/documentation-review.md`
- `customer-success/tasks/support-playbook.md`

**Procedimento:**
1. Desenvolver plano de onboarding específico para o novo produto:
   - Quais passos o cliente precisa dar para ativar?
   - Qual é o "primeiro valor" que ele precisa ver em 24h?
   - Qual é o sucesso esperado em 30 dias?
2. Criar documentação de suporte:
   - Guia de início rápido (1 página, sem jargão técnico)
   - FAQ com as 10 perguntas mais comuns (levantar com clientes beta)
   - Vídeo de walkthrough (máx. 5 minutos)
3. Definir critérios de saúde específicos para o produto:
   - O que significa engajamento ativo? (ex: rodou ao menos 1 análise por semana)
   - O que dispara alerta de risco?
4. Preparar equipe de suporte para volume adicional de tickets

**Output esperado:**
- Plano de onboarding documentado
- Documentação de suporte publicada (ou pronta para publicar no go-live)
- Critérios de saúde do novo produto definidos
- Estimativa de volume de suporte adicional e capacidade disponível

---

### Fase 6: Go-Live Coordenado
**Agente:** @orquestrador (coordena todos)
**Duração estimada:** 1 dia

**Checklist de go-live:**

| Item | Owner | Status |
|------|-------|--------|
| Feature com flag de release ativa em produção | @produto (CTO) | ☐ |
| Landing page ao ar | @marketing | ☐ |
| E-mail para base disparado | @marketing | ☐ |
| Clientes beta notificados sobre início da cobrança | @customer-success | ☐ |
| Lista de upsell pronta no CRM | @comercial | ☐ |
| Documentação de suporte publicada | @customer-success | ☐ |
| Monitoramento de erros ativo (Sentry) | @produto (CTO) | ☐ |
| Plano de rollback definido e comunicado | @produto (CTO) | ☐ |

**Protocolo D+1 (dia seguinte ao lançamento):**
- Revisar métricas de uso (primeiras ativações)
- Verificar volume de suporte (pico esperado)
- Coletar feedback do primeiro contato de CS

**Protocolo D+7:**
- Quantos clientes ativaram?
- Qual a taxa de ativação (clientes que completaram o onboarding / clientes que receberam acesso)?
- Top 3 problemas reportados
- Decisão: manter preço / ajustar / acelerar aquisição

---

## Critérios de Sucesso do Lançamento

| Métrica | Meta (30 dias) |
|---------|---------------|
| Taxa de ativação (clientes existentes) | ≥ 40% |
| Upsells fechados | ≥ 3 novos clientes no produto |
| NPS específico do produto | ≥ 8 |
| Tickets de suporte críticos | 0 (P0) |
| MRR incremental | ≥ R$1.500 |

---

## Notas Contextuais — {{produto_secundario}} (Lançamento em andamento)

- **Beta atual:** 3 clientes desde Q1 2026. Colher testimonials para usar no lançamento.
- **Timing crítico:** Lançar antes do fim do runway de 8 meses. {{produto_secundario}} pode adicionar R$9k+ MRR em 6 meses.
- **Concorrência:** Saipos e Goomer não têm nada equivalente. Usar isso no posicionamento.
- **Risco:** Clientes beta podem sentir que foram "cobaias" se não foram bem comunicados. CS deve contatar todos individualmente antes do anúncio público.
- **Integração 99Food:** Lançamento em maio. Se atrasar, não bloquear {{produto_secundario}} — lançar com iFood+Rappi e adicionar 99Food depois.

⚡ **ESCALAÇÃO:** Se adoção do {{produto_secundario}} em 30 dias for <20%, acionar @orquestrador para análise de pricing e posicionamento.
