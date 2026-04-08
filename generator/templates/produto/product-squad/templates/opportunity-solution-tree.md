# Template: Opportunity Solution Tree (OST)
> Baseado em: Teresa Torres — "Continuous Discovery Habits"
> Atualizar semanalmente conforme novas entrevistas são realizadas.

---

## COMO USAR ESTE TEMPLATE

O OST é uma árvore visual que conecta:

```
OUTCOME (topo)
    └── Oportunidade 1 (necessidade/dor/desejo do cliente)
            └── Solução 1A
                    └── Experimento 1A-i
            └── Solução 1B
                    └── Experimento 1B-i
    └── Oportunidade 2
            └── ...
    └── Oportunidade 3
            └── ...
```

**Regras de preenchimento:**
- O OUTCOME é definido antes de qualquer coisa. Mude o outcome e toda a árvore muda.
- Oportunidades vêm de entrevistas — nunca de brainstorm interno sem validação.
- Soluções só aparecem depois de oportunidades mapeadas. Nunca ao contrário.
- Experimentos são o menor teste possível antes de construir a solução completa.

---

## TEMPLATE EM BRANCO

### OUTCOME
> [Descreva o outcome desejado: qual mudança mensurável queremos ver no cliente ou na métrica de negócio?]

**Prazo:** [ex: Q2 2026 — Abril a Junho]
**Métrica que move:** [ex: Churn mensal de X% para Y%]

---

### OPORTUNIDADE 1: [nome]
> [Necessidade, dor ou desejo do cliente — baseado em entrevistas]

**Evidências:**
- Entrevistas: [quantas? com quem?]
- Frequência: [todos / maioria / alguns / raramente]
- Intensidade: [Alta / Média / Baixa]
- Citação: "[frase literal do cliente]"

#### Solução 1A: [nome]
- Descrição: [o que é essa solução?]
- Esforço estimado: [horas / dias / semanas]
- Hipótese: "Acreditamos que [solução] vai [outcome] para [cliente], porque [razão]."

**Experimento 1A-i:**
- O que faremos: [menor teste possível]
- Critério de validação: [X% faz Y]
- Duração: [máximo 1 semana]
- Status: [Planejado / Em execução / Concluído / Aprovado / Reprovado]

#### Solução 1B: [nome]
- Descrição: [...]
- Esforço estimado: [...]
- Hipótese: [...]

---

### OPORTUNIDADE 2: [nome]
> [...]

**Evidências:**
- Entrevistas: [...]
- Frequência: [...]
- Intensidade: [...]
- Citação: "[...]"

#### Solução 2A: [nome]
[...]

---

### OPORTUNIDADE 3: [nome]
[...]

---

## EXEMPLO PREENCHIDO — {{empresa}}

### OUTCOME
> Reduzir o churn mensal de 8% para 5% até junho de 2026

**Prazo:** Q2 2026 (Abril — Junho)
**Métrica que move:** Churn mensal (atualmente 8%)

---

### OPORTUNIDADE 1: Onboarding longo causa abandono precoce

> Clientes cancelam nas primeiras semanas por não conseguir completar a configuração inicial sem ajuda da equipe {{empresa}}.

**Evidências:**
- Entrevistas: 5 clientes churned entrevistados (pesquisa existente)
- Frequência: Maioria — 42% dos churns atribuem ao onboarding
- Intensidade: Alta — cliente cancela antes de ver o valor
- Citação: "Demorei 5 dias esperando vocês configurarem tudo. Quando ficou pronto, já tinha perdido o pique."

#### Solução 1A: Wizard de importação de cardápio
- Descrição: Interface passo-a-passo para o próprio dono importar o cardápio sem depender da equipe
- Esforço estimado: 2-3 semanas (dev + design)
- Hipótese: "Acreditamos que um wizard de onboarding vai reduzir o tempo de configuração inicial para menos de 4 horas para restaurantes com até 150 itens, porque hoje esse processo depende de intervenção manual da nossa equipe."

**Experimento 1A-i: Wizard manual assistido**
- O que faremos: Criar um Google Form + planilha modelo que simula o wizard. Próximos 3 onboardings usam esse processo — nossa equipe preenche os campos junto com o cliente via vídeo de 30 min.
- Critério de validação: 2 de 3 clientes completam o setup em menos de 4 horas com esse processo
- Duração: 2 semanas (próximos 3 onboardings)
- Status: Planejado

#### Solução 1B: Vídeo tutorial interativo de 20 minutos
- Descrição: Série de vídeos curtos (<5 min cada) cobrindo cada etapa do onboarding
- Esforço estimado: 1 semana (produção)
- Hipótese: "Acreditamos que tutoriais em vídeo vão reduzir as dúvidas de onboarding em 50%, diminuindo a necessidade de suporte humano."

**Experimento 1B-i: Vídeo de onboarding do cardápio**
- O que faremos: Gravar 1 vídeo de 8 min cobrindo importação de cardápio. Enviar para próximos 5 clientes em onboarding antes da sessão de setup.
- Critério de validação: 3 de 5 clientes chegam à sessão com o cardápio já preenchido no template
- Duração: 2 semanas
- Status: Planejado

---

### OPORTUNIDADE 2: Dono não sabe quais itens do cardápio geram mais margem

> Gestores tomam decisões de cardápio (promover, tirar, reposicionar itens) baseados em intuição, não em dados. Resultado: mantêm itens populares mas não rentáveis.

**Evidências:**
- Entrevistas: 3 clientes beta do {{produto_secundario}} + 2 entrevistas com clientes {{produto_principal}}
- Frequência: Maioria — gestores com >50 itens no cardápio
- Intensidade: Alta — "Não faço ideia se estou ganhando ou perdendo dinheiro por item"
- Citação: "Sei que a feijoada vende bastante, mas não sei se ela me dá lucro ou me come a margem."

#### Solução 2A: Score de rentabilidade por item ({{produto_secundario}})
- Descrição: Dashboard que mostra cada item com score de margem + volume, classificado em quadrante (estrela, vaca, burro, interrogação)
- Esforço estimado: Em desenvolvimento (beta ativo com 3 clientes)
- Hipótese: "Acreditamos que o score de rentabilidade vai levar donos de restaurante a tomar ao menos 1 ação de cardápio por semana (ajuste de preço, remoção ou promoção de item), aumentando o engajamento semanal com o produto."

**Experimento 2A-i: Revisão quinzenal de cardápio guiada**
- O que faremos: Agendar 1 sessão de 20 min com cada cliente beta do {{produto_secundario}}. Mostrar o score e perguntar: "Você faria alguma mudança com base nisso?"
- Critério de validação: 2 de 3 clientes identificam ao menos 1 ação concreta
- Duração: 2 semanas
- Status: Em execução

---

### OPORTUNIDADE 3: Gestão de múltiplas unidades sem visão consolidada

> Redes com 2+ restaurantes não conseguem ver o desempenho de todas as unidades em um único painel. Precisam acessar cada unidade separadamente.

**Evidências:**
- Entrevistas: 1 piloto ativo (Cantina do Sul, 8 unidades)
- Frequência: Baixa (segmento emergente — poucos clientes multi-unidade)
- Intensidade: Alta para redes (deal R$9.600/mês em jogo)
- Citação: "O gerente geral não consegue ver tudo. Cada unidade é uma ilha."

#### Solução 3A: Portal multi-unidade com dashboard consolidado
- Descrição: Tela única com KPIs de todas as unidades: estoque crítico, CMV, pedidos, alertas
- Esforço estimado: 4-6 semanas (roadmap P1 — julho 2026)
- Hipótese: "Acreditamos que o portal multi-unidade vai ser o principal motivo para a Cantina do Sul fechar o contrato anual de R$115.200."

**Experimento 3A-i: Mockup navegável com dados reais das 2 unidades piloto**
- O que faremos: Criar protótipo Figma do dashboard consolidado com dados reais das 2 unidades em piloto. Apresentar para o decisor da Cantina do Sul em reunião.
- Critério de validação: Decisor confirma que essa feature resolve sua principal objeção ao fechamento
- Duração: 1 semana (criação do mockup)
- Status: Planejado

---

## LOG DE ATUALIZAÇÕES

| Data | Atualização | Por quem |
|------|------------|---------|
| [preencher] | OST criado com 3 oportunidades iniciais | Product Squad |
| [preencher] | [próxima atualização] | [responsável] |
