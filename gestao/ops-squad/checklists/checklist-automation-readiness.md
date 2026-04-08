# Checklist: Prontidão para Automação

## Propósito
Validar se um processo está pronto para ser automatizado. Automatizar processo ruim = resultado ruim mais rápido. Automatizar processo instável = retrabalho constante. Este checklist garante que o investimento em automação gere ROI real e não desperdício sofisticado.

## Quando Aplicar
- Antes de iniciar qualquer sprint de automação
- Quando alguém pedir "automatiza isso"
- Na priorização de backlog de automações
- Em revisões trimestrais de automações existentes

---

## Critérios

- [ ] **Processo Documentado** — Existe SOP ou descrição clara do processo AS-IS. Cada passo, decisão e exceção está documentado. Não precisa ser perfeito, mas precisa existir. Sem documentação, a automação reflete o processo errado.

- [ ] **Processo Estável** — O processo não muda toda semana. Pelo menos 30 dias sem mudança significativa. Automatizar processo instável é construir em areia — cada mudança quebra a automação. Se mudou 3x no último mês: estabilizar primeiro, automatizar depois.

- [ ] **Volume Suficiente** — O processo executa com frequência que justifique automação (mínimo 3x/semana como regra geral). Quanto mais frequente, maior o ROI. Automatizar algo que acontece 1x/mês raramente se paga.

- [ ] **Input Padronizado** — Os inputs são previsíveis e estruturados. Dados entram em formato consistente, com campos definidos. Se cada caso chega diferente, a automação não resolve — resolve o problema de padronização de entrada primeiro.

- [ ] **Regras Claras** — As decisões no processo seguem regras explícitas (if/then), não julgamento humano complexo. Se a resposta para qualquer decisão é "depende do caso", sem regra definida, é sinal de que o processo precisa de mapeamento antes de automação.

- [ ] **Ferramentas Integráveis** — As ferramentas envolvidas têm API, webhook ou integração disponível (Zapier, N8N, Make). Verificar documentação da API antes de prometer. Automação via scraping de interface é frágil e quebra com qualquer update.

- [ ] **Etapas Desnecessárias Eliminadas** — Passos que não geram valor já foram removidos antes de automatizar. Aplicar princípio: eliminar > automatizar. Automatizar 15 passos quando 8 bastam cria automação complexa com mais pontos de falha.

- [ ] **ROI Positivo** — Cálculo claro: (tempo_manual × frequência × custo_hora) > (custo_setup + manutenção_anual). Regra rápida para Nova Safra Digital: automação deve se pagar em no máximo 3 meses. Considerar custo de manutenção ongoing, não só setup.

- [ ] **Owner Definido** — Alguém é responsável pela automação pós-deploy: monitorar, corrigir quando quebra, atualizar quando processo muda. Nome, não cargo. Automação órfã quebra silenciosamente e ninguém percebe até causar problema.

- [ ] **Fallback Manual** — Existe plano B documentado se a automação falhar. O time sabe executar o processo manualmente. Fallback testado periodicamente. Sem alternativa, a operação para completamente até alguém debugar.

---

## Score Mínimo
- Mínimo: **7 de 10 critérios** atendidos
- Obrigatórios (qualquer um que falhe bloqueia a automação): **Processo Documentado + Regras Claras + ROI Positivo**
- Se qualquer obrigatório falhar, automação não inicia — resolver pré-requisito primeiro

---

## Ações quando Reprovado

| Critério que Falhou | Ação |
|--------------------|------|
| Processo não documentado | Executar `tasks/task-process-mapping.md` primeiro |
| Processo instável | Estabilizar por 30 dias, monitorar mudanças, reavaliar |
| Volume insuficiente | Manter manual — reavaliar em 3 meses |
| Input não padronizado | Criar formulário de entrada estruturado antes de automatizar |
| Regras não claras | Mapear árvore de decisão com stakeholders |
| Ferramenta não integrável | Avaliar alternativa com API ou aceitar processo manual |
| Etapas não eliminadas | Simplificar o processo antes de automatizar |
| ROI negativo | Calcular breakeven, considerar automação parcial ou manter manual |
| Sem owner | Definir responsável antes de iniciar — sem owner, não automatiza |
| Sem fallback | Documentar processo manual como contingência |

---

## Referência Rápida de ROI (Nova Safra Digital)

Com time de 6 pessoas e custo médio de R$50/hora (estimativa):

| Frequência | Tempo Economizado/Execução | Economia Mensal | Break-even 3 meses |
|-----------|--------------------------|----------------|-------------------|
| Diária (20x/mês) | 15 min | R$250 | R$750 de setup |
| 3x/semana (12x/mês) | 30 min | R$300 | R$900 de setup |
| Semanal (4x/mês) | 1h | R$200 | R$600 de setup |
| Quinzenal (2x/mês) | 2h | R$200 | R$600 de setup |

> Exemplo: Onboarding manual — 1 vez/semana, 8h por ciclo vs 2h no TO-BE = 6h economizadas × 4 semanas = 24h/mês × R$50 = R$1.200/mês. Setup de R$3.600 se paga em 3 meses. ✅ ROI positivo.
