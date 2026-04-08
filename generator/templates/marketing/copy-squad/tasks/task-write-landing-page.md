# TASK: Escrever Landing Page
> ID: COPY-001
> Owner: @marketing / Copy Squad
> Especialista: Gary Halbert (via Copy Chief)
> Estimativa: 2-4 horas

---

## OBJETIVO

Produzir o copy completo de uma landing page que converte visitantes em leads ou trials. O copy deve seguir estrutura comprovada de direct response, ter benefícios claros, prova social e um único CTA.

---

## PRÉ-REQUISITOS

Antes de iniciar, confirme que você tem:
- [ ] Nome do produto e proposta de valor principal
- [ ] Segmento de audiência e dor principal (ICP do `context.md`)
- [ ] Objetivo da página: gerar lead (email) ou trial gratuito ou venda direta
- [ ] Ao menos 1 depoimento ou dado de resultado real
- [ ] URL ou contexto da página (nova ou revisão?)

---

## PROCEDIMENTO

### Etapa 1: Pesquisa de Audiência (30 min)
1. Leia a seção de ICP e Posicionamento do `context.md`
2. Liste as 3 principais dores do ICP em linguagem própria (não linguagem de produto)
3. Liste as 3 principais objeções antes da compra
4. Identifique o nível de consciência: não sabe que tem problema / sabe que tem problema / está buscando solução / conhece o produto

**Entregável:** Parágrafo de pesquisa com dores + objeções + nível de consciência

### Etapa 2: Definir a Oferta e o Hook (20 min)
1. Qual é o resultado específico e mensurável que o produto entrega?
2. Qual é o diferencial mais defensável frente aos concorrentes?
3. Qual é o hook — o ângulo único que diferencia esse copy?
4. Qual é a promessa principal da página?

**Entregável:** 1 parágrafo com: resultado + diferencial + hook + promessa

### Etapa 3: Escrever o Copy Seção por Seção (60-90 min)
Use o template em `templates/landing-page-template.md`. Siga esta ordem:

1. **Hero:** Headline (3 variações) + subheadline + CTA primário
2. **Problema:** Descreve a dor atual — em linguagem do cliente
3. **Agitação:** Por que o problema é pior do que parece — consequências reais
4. **Solução:** O produto como saída — não features, resultados
5. **Como funciona:** 3-4 passos simples — processo de onboarding ou uso
6. **Prova social:** Depoimentos + dados + logos se tiver
7. **Features/Benefícios:** Lista de bullets benefit-first
8. **Pricing:** Se aplicável — tabela de planos com CTA por plano
9. **FAQ:** 4-6 objeções respondidas diretamente
10. **CTA Final:** Reforça a promessa principal + chama para ação

### Etapa 4: Revisão contra Checklist (20 min)
Execute `checklist-copy-review.md` item por item. Documente quais itens passaram e quais precisam de ajuste.

### Etapa 5: Iteração (20-30 min)
Corrija os pontos que falharam no checklist. Mínimo 1 rodada de revisão após o primeiro rascunho.

### Etapa 6: Entrega
Formate o output conforme template padrão do Copy Chief (`config/copy-chief.md`):
- Copy completo por seção
- 3 variações de headline
- Notas do Copy Chief: decisão criativa, o que testar, o que ajustar se não converter

---

## EXEMPLO: LANDING PAGE COZINHA DIGITAL — NOVA SAFRA DIGITAL

### Briefing
- **Produto:** {{produto_principal}} (plano Pro, R${{ticket_medio}}/mês)
- **Audiência:** Dono de restaurante independente, 1-3 unidades, faturamento R$80k-R$300k/mês
- **Objetivo:** Gerar trial gratuito de 14 dias
- **Dor principal:** "Perco dinheiro porque não sei o que estou gastando em tempo real"
- **Objeção principal:** "Já tentei outros sistemas e minha equipe não adota"
- **Prova disponível:** 3 cases, depoimento da Cantina do Sul (piloto), dado: -34% desperdício

### Headline (3 variações)
```
OPÇÃO A (Problema/Solução):
"Ainda descobrindo o desperdício do mês passado quando já é final do próximo mês?"

OPÇÃO B (Resultado específico):
"Da cozinha ao caixa em tempo real. Sem planilha. Onboarding em 2 dias."

OPÇÃO C (Social proof + resultado):
"Como donos de restaurante estão cortando desperdício em até 34% sem mudar a equipe"
```

### Subheadline
```
{{empresa}} unifica cardápio, estoque, fornecedores e delivery em uma única plataforma.
Você finalmente sabe, em tempo real, onde está cada centavo do seu restaurante.
```

### Seção Problema
```
Você termina o mês, abre o DRE e percebe: o faturamento estava bom, mas a margem sumiu.
Desperdício que ninguém contabilizou. Estoque que faltou na hora errada. Pedido de fornecedor
que entrou pelo preço errado. Tudo registrado em planilhas diferentes, por pessoas diferentes,
sem conversar entre si.

Não é falta de dedicação. É falta de sistema.
```

### CTA
```
[Começar trial grátis de 14 dias]
Sem cartão de crédito. Cancele quando quiser.
Setup completo em 2 dias com nossa equipe.
```

### FAQ (objeções principais)
```
P: Minha equipe vai conseguir usar?
R: Sim. O onboarding guiado está incluso no plano Pro e Multi-Unidade.
   Sua equipe estará operando em até 2 dias. Se não estiver, a gente continua até funcionar.

P: Já tentei outro sistema e não deu certo.
R: Entendemos. A maioria dos sistemas pede 3 semanas de implantação e deixa você sozinho.
   Nossa média é 2 dias porque fazemos junto com você — e continuamos disponíveis depois.

P: Funciona com iFood e Rappi?
R: Sim. A integração com iFood, Rappi e 99Food é nativa — sem API de terceiro, sem custo extra.

P: E se eu quiser cancelar?
R: Sem multa, sem burocracia. Cancele pelo painel a qualquer momento.
```

---

## CHECKLIST DE VALIDAÇÃO DA TASK

Antes de considerar a task concluída, verifique:
- [ ] Todas as 10 seções da landing page foram escritas
- [ ] Checklist de copy foi executado (12 itens)
- [ ] 3 variações de headline foram entregues
- [ ] Pelo menos 1 elemento de prova social foi incluído
- [ ] CTA está claro e único em cada seção
- [ ] Linguagem está em nível do cliente (não jargão técnico)
- [ ] Benefício está antes da feature em cada seção

---

## NOTAS FINAIS

- **Prioridade:** Converter visita em trial grátis — não em venda direta
- **Testar primeiro:** Opção A vs Opção B de headline (problema vs resultado)
- **Dado a acompanhar:** Taxa de conversão visita → trial. Benchmark: 3-8% para landing page de SaaS B2B
