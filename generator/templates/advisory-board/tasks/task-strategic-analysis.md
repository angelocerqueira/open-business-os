# TASK: Análise Estratégica de Decisão
> Arquivo: `tasks/task-strategic-analysis.md`
> Agente responsável: Strategic Advisor + conselheiros relevantes
> Versão: 1.0

---

## OBJETIVO

Conduzir uma análise estratégica estruturada de uma decisão importante, garantindo que múltiplas perspectivas foram consideradas, riscos mapeados e a decisão foi classificada corretamente como Type 1 (irreversível) ou Type 2 (reversível) antes de agir.

---

## QUANDO USAR ESTA TASK

- Decisão com impacto em múltiplas áreas da empresa
- Decisão que não pode ser facilmente revertida
- Dilema de founder sem resposta óbvia
- Momento de crise ou mudança de direção estratégica
- Decisão que os founders já discutiram mas não chegaram a consenso

---

## PRÉ-REQUISITOS

- [ ] Decisão enunciada claramente em uma frase (o que está sendo decidido?)
- [ ] Contexto documentado: qual é a situação atual? por que esta decisão é necessária agora?
- [ ] Pelo menos 2 alternativas identificadas (incluindo "não fazer nada")
- [ ] `context.md` consultado para dados atuais da empresa

---

## PROCEDIMENTO

### Etapa 1 — Enunciar e classificar a decisão (10 min)

**1.1. Enunciar com precisão:**
Transforme o dilema em uma decisão com verbo de ação:
- Impreciso: "Estamos pensando em levantar capital"
- Preciso: "Devo aceitar o investimento de R$500k da [investidora] nas condições propostas?"

**1.2. Classificar (usar `*classify*`):**
- Teste de reversibilidade: se der errado, podemos desfazer em <30 dias com custo razoável?
- Type 1 (irreversível): ir para Etapa 2 com formato Strategic Council
- Type 2 (reversível): ir para Etapa 2 com formato Quick Counsel

**1.3. Definir deadline:**
- Quando esta decisão precisa ser tomada?
- Há custo de não decidir? Qual?

---

### Etapa 2 — Mapear alternativas (15 min)

Liste pelo menos 3 opções (regra: sempre incluir "manter o status quo" como opção):

| Opção | Descrição | Custo/Esforço | Potencial de Upside | Risco de Downside |
|-------|-----------|---------------|--------------------|--------------------|
| A — [nome] | [descrição] | [estimativa] | [upside] | [risco] |
| B — [nome] | [descrição] | [estimativa] | [upside] | [risco] |
| C — Status quo | Não fazer nada | [custo de manter] | [upside de manter] | [risco de inação] |

---

### Etapa 3 — Convocar perspectivas do Advisory Board (20-45 min)

**Para Type 2 (Quick Counsel):**
- Selecionar 1-2 conselheiros mais relevantes
- Cada um contribui com posição em 1 parágrafo

**Para Type 1 (Strategic Council):**
- Selecionar 3-5 conselheiros por perspectiva relevante
- Cada um faz análise completa (posição + argumentos + riscos)
- Strategic Advisor identifica convergências e tensões

**Perspectivas disponíveis:**
- Estratégia → Peter Drucker
- Pessoas/Decisões difíceis → Ben Horowitz
- [Adicionar conforme expansão do board — ver ARCHITECTURE.md]

---

### Etapa 4 — Debater e identificar tensões (15 min, apenas Type 1)

O Strategic Advisor facilita:
1. Onde os conselheiros concordam? (consenso)
2. Onde divergem? (tensão — aprofundar)
3. A divergência é por dados diferentes ou por valores diferentes?
4. Qual das perspectivas tem o argumento mais robusto para este contexto específico?

---

### Etapa 5 — Sintetizar e decidir (10 min)

**Formato de síntese:**
```
SÍNTESE ESTRATÉGICA: [tema]
DECISÃO RECOMENDADA: [opção A/B/C]
FUNDAMENTO: [principal argumento em 2-3 linhas]
CONDIÇÕES: [o que precisa ser verdade para funcionar]
RISCOS ACEITOS: [o que pode dar errado e como mitigar]
REVISÃO: [quando reavaliar — máximo 90 dias]
```

---

### Etapa 6 — Documentar (10 min)

Usar `templates/decision-brief.md` para registro formal.

Arquivar em `/decisions/YYYY-MM-DD-[tema].md`.

---

## CHECKLIST DE VALIDAÇÃO (QA OBRIGATÓRIO)

Execute antes de declarar a análise completa:

- [ ] Decisão enunciada com precisão (verbo de ação + contexto)
- [ ] Decisão classificada como Type 1 ou Type 2 com justificativa
- [ ] Pelo menos 3 alternativas avaliadas (incluindo status quo)
- [ ] Ao menos 2 perspectivas distintas consideradas
- [ ] Riscos mapeados para a opção recomendada
- [ ] Reversibilidade explicitada: como desfazer se der errado?
- [ ] Deadline definido e owner identificado
- [ ] Data de revisão agendada (máximo 90 dias)
- [ ] Decisão documentada em decision-brief

---

## EXEMPLO: NOVA SAFRA DIGITAL

**Decisão em análise:** "Devo aceitar investimento externo de R$500k para acelerar crescimento?"

**Classificação:** Type 1 — irreversível. Aceitar investimento significa ceder equity, mudar incentivos e ter um co-owner na empresa. Não há "desfazer" razoável depois da assinatura.

**Alternativas:**
| Opção | Descrição |
|-------|-----------|
| A — Aceitar o investimento | R$500k, ceder X% de equity, metas acordadas |
| B — Rejeitar e bootstrap | Crescer com a receita atual, 100% equity |
| C — Negociar outros termos | Aceitar mas com condições diferentes (valuation, vesting, cláusulas) |

**Perspectivas do Advisory Board:**

*Peter Drucker:* "Qual é o uso específico do capital? Se não há resposta clara sobre o que R$500k muda na capacidade de entrega de valor para o cliente, o capital vai financiar ineficiência, não crescimento."

*Ben Horowitz:* "A pergunta não é se você quer o capital. É se você está pronto para o que vem com ele. Investidor é um co-owner. Você já sabe exatamente o que ele vai cobrar, com que frequência e em que formato?"

**Síntese:** A decisão é Type 1 e deve ser tomada com análise profunda. As perspectivas convergem na necessidade de clareza sobre uso do capital e termos antes de decidir. Recomendação: definir o plano de uso do capital em detalhe antes da reunião final com o investidor.
