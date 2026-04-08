# Template: Mapa de Processo

> Use este template para documentar qualquer processo de negócio.
> Preencher junto com o dono do processo. Nunca documentar sem conversar com quem executa.
> Publicar no Google Drive: `2. Areas/[área correspondente]/`

---

## Metadados

| Campo | Valor |
|-------|-------|
| **Nome do processo** | [nome descritivo] |
| **Área** | [Produto / CS / Comercial / Marketing / Operações] |
| **Owner** | [Nome da pessoa responsável] |
| **Frequência** | [Diária / Semanal / Quinzenal / Mensal / Por evento] |
| **Tempo atual (AS-IS)** | [N horas ou dias] |
| **Tempo proposto (TO-BE)** | [N horas ou dias] |
| **Ferramentas envolvidas** | [lista de sistemas usados no processo] |
| **Data de criação** | [YYYY-MM-DD] |
| **Próxima revisão** | [YYYY-MM-DD — recomendado: 90 dias] |
| **Versão** | 1.0 |

---

## Propósito

> Por que esse processo existe? O que acontece se não for executado?

[Descrever em 2-3 frases o valor que esse processo entrega para o negócio ou para o cliente.]

---

## Trigger

> O que inicia esse processo?

- [ ] Evento externo: [ex: novo restaurante assinou contrato]
- [ ] Evento interno: [ex: Lucas finaliza setup técnico]
- [ ] Calendário: [ex: toda segunda-feira]
- [ ] Outro: [descrever]

---

## Pré-Requisitos

> O que precisa estar pronto antes de iniciar?

- [ ] [pré-requisito 1]
- [ ] [pré-requisito 2]
- [ ] [pré-requisito 3]

---

## Mapa AS-IS (Estado Atual)

| # | Etapa | Quem Executa | Ferramenta | Tempo | Observação |
|---|-------|-------------|-----------|-------|-----------|
| 1 | [ação] | [nome] | [sistema] | [N min] | [nota se relevante] |
| 2 | [ação] | [nome] | [sistema] | [N min] | |
| 3 | [ação] | [nome] | [sistema] | [N min] | |
| 4 | [ação] | [nome] | [sistema] | [N min] | |
| 5 | [ação] | [nome] | [sistema] | [N min] | |
| **Total** | | | | **[N horas]** | |

---

## Gargalos Identificados

| # | Gargalo | Tipo | Impacto | Owner do Problema |
|---|---------|------|---------|-----------------|
| 1 | [descrição] | [Fila / Dependência / Decisão / Conhecimento / Ferramenta] | [N h/semana] | [nome] |
| 2 | [descrição] | | | |
| 3 | [descrição] | | | |

**Key Person Risk?**
- [ ] Sim — quem: [nome] — o que morre: [descrição]
- [ ] Não — processo pode ser executado por qualquer pessoa treinada

---

## Oportunidades de Automação

> Aplicar `checklists/checklist-automation-readiness.md` antes de avançar.

| # | Etapa do Processo | Tipo de Automação | Prontidão | ROI Estimado |
|---|------------------|------------------|-----------|-------------|
| 1 | [etapa] | [template / trigger / integração / workflow] | [pronto / precisa prep] | [X meses] |
| 2 | [etapa] | | | |

---

## Mapa TO-BE (Estado Futuro)

| # | Etapa | Quem Executa | Ferramenta | Tempo | Mudança |
|---|-------|-------------|-----------|-------|---------|
| 1 | [ação] | [nome / automação] | [sistema] | [N min] | [eliminado / automatizado / simplificado] |
| 2 | [ação] | | | | |
| 3 | [ação] | | | | |
| **Total** | | | | **[N horas]** | **Redução: [%]** |

**Etapas eliminadas:** [lista das etapas do AS-IS que não existem mais no TO-BE]

---

## Plano de Implementação

| # | Ação | Owner | Prazo | Dependência |
|---|------|-------|-------|------------|
| 1 | [ação para migrar AS-IS → TO-BE] | [nome] | [data] | [nenhuma / depende de #N] |
| 2 | | | | |
| 3 | | | | |

---

## Exceções e Variantes

> O que foge do fluxo padrão e como tratar?

| Situação | Como Tratar | Quem Decide |
|---------|------------|------------|
| [ex: dados de onboarding incompletos] | [ação] | [nome] |
| [ex: integração com delivery falha] | [ação] | [nome] |

---

## Checklist de Validação Final

- [ ] Trigger e output do processo estão claros
- [ ] Todas as etapas têm owner, ferramenta e tempo estimado
- [ ] Gargalos foram identificados e quantificados (horas/semana)
- [ ] Key person risk foi avaliado
- [ ] Oportunidades de automação passaram pelo checklist de prontidão
- [ ] TO-BE é viável para o contexto atual ({{num_pessoas}} pessoas, recursos limitados)
- [ ] Plano de implementação tem owners e prazos realistas
- [ ] Documento publicado no Google Drive (estrutura PARA)
- [ ] Owner do processo foi comunicado e concordou

---

## Histórico de Revisões

| Data | Autor | Alteração |
|------|-------|----------|
| [YYYY-MM-DD] | [nome] | Versão inicial |
