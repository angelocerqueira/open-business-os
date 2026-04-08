# Task: Mapeamento de Oportunidades (OST)
> Agente responsável: Teresa Torres (convocado pelo Product Strategist)
> Framework: Opportunity Solution Tree (Torres, 2021)
> Duração estimada: 2-4 semanas (ciclo completo)

---

## OBJETIVO

Mapear o espaço de oportunidades de um outcome específico antes de definir soluções. O resultado é um OST (Opportunity Solution Tree) que conecta o outcome desejado às oportunidades reais dos clientes — e só então às soluções e experimentos.

**Por que fazer isso antes de priorizar features?**
Porque a maioria dos times define soluções antes de entender o espaço de problemas. Isso leva a construir coisas corretas para os problemas errados.

---

## PRÉ-REQUISITOS

- [ ] Outcome definido (não uma feature — um comportamento mensurável que queremos mudar)
- [ ] Acesso a pelo menos 3 clientes para entrevistar
- [ ] Dados de churn e feedback existentes no context.md consultados
- [ ] Checklist de discovery revisado (`checklists/checklist-discovery.md`)

---

## PROCEDIMENTO

### Etapa 1: Definir o Outcome (30 min)

O outcome é o que queremos que mude no comportamento do cliente ou na métrica do negócio. Deve ser mensurável e fora do controle direto da equipe.

**Exemplos corretos:**
- "Reduzir tempo de onboarding de 5 para 2 dias"
- "Aumentar % de clientes que usam o módulo {{produto_secundario}} semanalmente"
- "Reduzir churn mensal de 8% para 5%"

**Exemplos errados (são outputs, não outcomes):**
- "Lançar onboarding self-service" → isso é a solução, não o outcome
- "Adicionar notificações de estoque" → isso é uma feature

**Pergunta-chave:** "Qual mudança de comportamento queremos ver no cliente quando essa iniciativa funcionar?"

---

### Etapa 2: Entrevistar Clientes (1-2 semanas)

Conduzir 2-3 entrevistas de discovery por semana. Não para validar soluções — para descobrir oportunidades.

**Perfis prioritários para {{empresa}}:**
- Clientes que cancelaram (churn): entender a dor real que levou ao cancelamento
- Clientes ativos com alto engajamento: entender o que funciona e por quê
- Clientes em onboarding: observar onde travam, o que confunde
- Prospects que não fecharam: entender objeções e problemas não resolvidos pelo produto

**Roteiro base (adapte por perfil):**
1. "Me conta como você gerencia [área específica — estoque, cardápio, fornecedores] hoje."
2. "Qual a parte mais frustrante desse processo?"
3. "Me conta a última vez que esse problema aconteceu. O que você fez?"
4. "O que você faz quando [solução atual] não funciona?"
5. "Se você pudesse mudar uma coisa no seu processo de [área], o que seria?"

**Regras de condução:**
- Gravar (com permissão) ou anotar em tempo real
- Nunca apresentar sua solução durante a entrevista
- Perguntar sobre comportamento passado, não intenção futura
- Terminar com: "Tem alguém que você acha que eu deveria conversar sobre isso?"

---

### Etapa 3: Extrair Oportunidades (após cada entrevista)

Após cada entrevista, extrair oportunidades no formato:

```
OPORTUNIDADE: [descrição da necessidade, dor ou desejo do cliente]
FONTE: [nome do entrevistado / perfil]
FREQUÊNCIA: [todos / maioria / alguns / raramente]
INTENSIDADE: [Alta / Média / Baixa] — [justificativa em 1 frase]
CITAÇÃO REAL: "[frase literal do entrevistado que evidencia a oportunidade]"
```

**Exemplo real ({{empresa}}):**
```
OPORTUNIDADE: Não saber antecipadamente quando o estoque vai acabar
FONTE: Cliente churned (restaurante 2 unidades, São Paulo)
FREQUÊNCIA: Maioria dos clientes (problema reportado por 3 de 4 entrevistados)
INTENSIDADE: Alta — "A última ruptura me custou R$4k em pedidos cancelados num sábado"
CITAÇÃO REAL: "Quando percebo que acabou, já perdi o fim de semana."
```

---

### Etapa 4: Priorizar Oportunidades

Após 5+ entrevistas, organizar as oportunidades por:

| Critério | Peso | Como medir |
|---------|------|-----------|
| Frequência | 30% | Quantos clientes mencionaram? |
| Intensidade da dor | 30% | Qual o custo real do problema para o cliente? |
| Alinhamento com outcome | 25% | Resolver isso move a métrica do outcome? |
| Viabilidade | 15% | A equipe consegue endereçar em 1-2 sprints? |

**Top 3 oportunidades identificadas para {{empresa}} (contexto Q2 2026):**
1. **Onboarding confuso causa abandono precoce** — 42% dos churns, alta intensidade, diretamente no P0
2. **Falta de visibilidade de margem por item** — oportunidade central do {{produto_secundario}}, alta intensidade para donos
3. **Alertas de estoque não chegam no momento certo** — frustração frequente, viabilidade média

---

### Etapa 5: Mapear Soluções

Para cada oportunidade priorizada, listar 2-3 soluções possíveis (sem julgamento ainda):

```
OPORTUNIDADE: [descrição]
SOLUÇÕES CANDIDATAS:
  A) [solução mais simples — menor esforço]
  B) [solução intermediária]
  C) [solução mais completa — maior impacto]
CRITÉRIO DE ESCOLHA: [qual solução testar primeiro e por quê]
```

---

### Etapa 6: Desenhar Experimentos

Para a solução escolhida, definir o menor experimento possível:

```
HIPÓTESE: "Acreditamos que [solução] vai [outcome esperado] para [cliente], porque [razão]."
EXPERIMENTO: [o que vamos fazer — mockup, wizard of oz, teste A/B, entrevista com protótipo]
CRITÉRIO DE VALIDAÇÃO: "Se X% dos testados [fizer comportamento Y], a hipótese é confirmada."
DURAÇÃO: [máximo 1 semana de coleta]
CUSTO SE ERRADO: [o que perdemos se o experimento falhar]
```

---

## EXEMPLO COMPLETO: {{empresa}}

**Outcome escolhido:** Reduzir tempo de onboarding de 5 dias para 2 dias

**Oportunidades mapeadas:**
1. Configuração inicial do cardápio é feita manualmente pela equipe interna (planilha)
2. Dono do restaurante não entende como conectar o iFood na primeira sessão
3. Equipe de cozinha não sabe para quem pedir ajuda quando trava

**Oportunidade priorizada:** #1 — configuração manual via planilha interna (gargalo operacional interno)

**Solução candidata:** Wizard de importação de cardápio com template padronizado

**Hipótese:** "Acreditamos que um wizard de importação de cardápio vai reduzir o tempo de configuração inicial de 2 dias para 4 horas para donos de restaurantes com cardápio até 150 itens, porque hoje eles dependem da nossa equipe para fazer a importação manualmente."

**Experimento:** Criar um wizard simples (mesmo que parcialmente manual no back) e medir o tempo de setup nos próximos 3 onboardings.

---

## CHECKLIST DE CONCLUSÃO

- [ ] Outcome definido e aprovado pelo CPO/CTO
- [ ] Mínimo de 5 entrevistas realizadas
- [ ] Oportunidades extraídas e documentadas com citações reais
- [ ] Top 3 oportunidades priorizadas com critérios explícitos
- [ ] Soluções candidatas mapeadas para ao menos a #1 oportunidade
- [ ] Hipótese e experimento desenhados para a solução escolhida
- [ ] OST atualizado em `templates/opportunity-solution-tree.md`
- [ ] Próximo ciclo de entrevistas agendado
