# Checklist de Discovery
> Usar antes de decidir construir qualquer feature ou priorizar qualquer item do roadmap.
> Agente responsável: Teresa Torres
> Regra: Se 3 ou mais itens estiverem incompletos, não avance para a solução.

---

## CHECKLIST

### 1. Entrevistas realizadas (não apenas pesquisas)
- [ ] Realizei ao menos 3 entrevistas individuais com clientes ou usuários reais sobre esse problema
- [ ] As entrevistas foram conduzidas com perguntas abertas sobre comportamento passado (não "você usaria X?")
- [ ] Pelo menos 1 entrevista foi com um cliente que **cancelou** ou **não adotou** a feature relacionada

> **Por que importa:** Surveys e formulários medem intenção, não comportamento. Entrevistas revelam o contexto real do problema.

---

### 2. Outcome definido (não output)
- [ ] O objetivo dessa iniciativa é um **outcome mensurável** (ex: "reduzir churn de 8% para 5%")
- [ ] O outcome não é uma feature ou entrega ("lançar X", "adicionar Y") — é uma mudança de comportamento ou métrica

> **Teste rápido:** Consigo preencher a frase "Quando isso funcionar, vou ver [mudança mensurável] nos dados"? Se não, o outcome ainda não está definido.

---

### 3. Múltiplas oportunidades mapeadas
- [ ] Identifiquei ao menos 3 oportunidades diferentes que poderiam endereçar esse outcome
- [ ] As oportunidades foram extraídas de entrevistas reais, não de brainstorm interno
- [ ] Escolhi uma oportunidade para priorizar com base em frequência, intensidade e alinhamento — não preferência pessoal

> **Armadilha comum:** Ir direto para a solução "óbvia" sem mapear o espaço de oportunidades. A solução óbvia raramente é a melhor.

---

### 4. Hipótese explícita
- [ ] A decisão de construir tem uma hipótese documentada no formato:
  "Acreditamos que [solução] vai [outcome esperado] para [cliente], porque [razão]."
- [ ] A hipótese é falsificável — existe um resultado que provaria que estou errado

> **Exemplo correto:** "Acreditamos que um wizard de onboarding vai reduzir o tempo de setup para menos de 2 dias para restaurantes com até 150 itens, porque hoje esse processo depende de intervenção manual da nossa equipe."

---

### 5. Suposições críticas identificadas
- [ ] Listei as principais suposições implícitas desta solução (ao menos 3)
- [ ] Classifiquei cada suposição por risco (alta/média/baixa) e grau de conhecimento (sei/não sei)
- [ ] Identifiquei qual suposição, se falsa, tornaria a solução inútil

> **A suposição mais perigosa é a que você achou tão óbvia que não precisava testar.**

---

### 6. Menor teste possível desenhado
- [ ] Antes de construir a solução completa, há um experimento de baixo custo definido
- [ ] O experimento tem duração máxima de 1 semana para coletar dados
- [ ] Existe um critério claro de aprovação: "Se X% fizer Y, a hipótese é válida"

> **Pergunta de controle:** "Qual a menor coisa que posso fazer para aprender se essa solução funciona antes de colocar um sprint nela?"

---

### 7. Custo de estar errado calculado
- [ ] Sei quanto tempo de desenvolvimento a solução vai consumir
- [ ] Sei o que perdemos (tempo, custo, oportunidade) se a hipótese estiver errada
- [ ] O custo de estar errado é aceitável dado o potencial de acerto

---

### 8. Dados existentes consultados
- [ ] Consultei o context.md para dados de churn, feedback de clientes e uso do produto
- [ ] Consultei métricas de engajamento das features existentes (se disponíveis)
- [ ] Identifiquei se há dados qualitativos anteriores sobre esse problema (pesquisas de NPS, entrevistas passadas)

---

### 9. Escopo delimitado
- [ ] Sei exatamente o que está **dentro** e **fora** do escopo desta iniciativa
- [ ] Há uma definição de "done" clara — sei quando a feature/experimento estará completo
- [ ] O escopo não cresceu desde a definição inicial sem nova aprovação

---

### 10. Próximo ciclo de entrevistas agendado
- [ ] Independente do resultado desta decisão, o próximo ciclo de entrevistas já está agendado
- [ ] Há pelo menos 2 entrevistas marcadas para a semana que vem
- [ ] O aprendizado desta iniciativa vai alimentar o próximo ciclo de discovery

---

## RESULTADO DO CHECKLIST

| Itens completos | Recomendação |
|----------------|-------------|
| 10/10 | Avance para construção com confiança alta |
| 7-9/10 | Avance, mas documente os gaps de conhecimento |
| 5-6/10 | Pause. Complete os itens 1-6 antes de continuar |
| < 5/10 | Reinicie o processo de discovery. Você está adivinhando. |

---

## NOTAS DE APLICAÇÃO ({{empresa}})

**Para o {{produto_secundario}} (lançamento Q2):**
- Itens 1-3 parcialmente completos (beta com 3 clientes)
- Falta: entrevistas com clientes que **não** ativaram o {{produto_secundario}} no beta
- Falta: hipótese documentada para conversão trial → pago

**Para Onboarding self-service (P0):**
- Itens 1-2 completos (dado de churn indica problema, mas entrevistas formais pendentes)
- Recomendação: entrevistar os próximos 3 clientes em onboarding para observar o processo ao vivo
