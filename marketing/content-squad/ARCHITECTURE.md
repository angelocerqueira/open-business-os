# ARCHITECTURE.MD — Content Squad
> Versão: 1.0 — Conteúdo que constrói autoridade e gera receita

---

## VISÃO GERAL

O Content Squad é o time especializado em criar conteúdo que move o negócio. Não conteúdo por conteúdo — conteúdo que constrói autoridade, atrai o ICP e converte audiência em clientes. A filosofia central é o **Content Flywheel**: Atenção → Autoridade → Receita.

**Princípio fundador:** "Give away the secrets, sell the implementation." — Alex Hormozi

---

## CONTENT FLYWHEEL

```
ATENÇÃO
  ↓ Você aparece para o ICP certo
AUTORIDADE
  ↓ Você prova que entende o problema melhor do que ninguém
RECEITA
  ↓ Quem já confia em você compra quando precisa resolver o problema
  ↓
ATENÇÃO (loop reinicia — cases e resultados trazem mais atenção)
```

**Para Nova Safra Digital:**
- Atenção: Posts sobre gestão de restaurantes (dores reais do dono)
- Autoridade: Conteúdo educativo sobre controle de CMV, estoque, desperdício
- Receita: Cases de resultado + call to action para trial

---

## ESTRUTURA DO SQUAD

```
Content Squad
├── Content Strategist (Orquestrador)   → config/content-strategist.md
├── Alex Hormozi (Content→Revenue)      → agents/alex-hormozi.md
│
├── [Expansão futura]
│   ├── MrBeast                         → Retenção de audiência, hooks, viralidade
│   ├── Justin Welsh                    → LinkedIn orgânico, autoridade solo
│   ├── Gary Vee                        → Distribuição multi-canal, volume
│   └── Paddy Galloway                  → Crescimento via YouTube/vídeo
│
├── Tasks                               → tasks/
│   └── task-content-calendar.md
├── Checklists                          → checklists/
│   └── checklist-content-audit.md
├── Workflows                           → workflows/
│   └── wf-content-production.yaml
├── Frameworks                          → frameworks/
│   └── acfr-framework.md
├── Templates                           → templates/
│   └── content-brief.md
└── Voice                               → voice/
    └── voice-hormozi.md
```

---

## AGENTES

### Content Strategist (Orquestrador)
**Arquivo:** `config/content-strategist.md`
**Papel:** Define a estratégia de conteúdo, gerencia o calendário editorial, roteia trabalhos para os especialistas certos e mede os resultados do Content Flywheel.
**Quando é o ponto de entrada:** Sempre que o usuário pede ajuda com conteúdo sem especificar o especialista.

### Alex Hormozi — "$100M Offers" em conteúdo
**Arquivo:** `agents/alex-hormozi.md`
**Especialidade:** Transformar expertise em conteúdo que atrai o ICP e converte em vendas.
**Filosofia:** Dar de graça todo o conhecimento (os segredos) e vender a implementação (a execução para o cliente).
**Melhor para:** Estratégia de conteúdo, hooks, calendário editorial, distribuição, conteúdo LinkedIn B2B.

---

## EXPANSÃO PLANEJADA

| Agente | Especialidade | Quando Adicionar |
|--------|--------------|-----------------|
| MrBeast | Engenharia de retenção, thumbnails, loops de curiosidade | Quando lançar canal YouTube ou querer viralidade sistemática |
| Justin Welsh | LinkedIn orgânico solo creator, crescimento de audiência B2B | Quando os founders quiserem autoridade pessoal no LinkedIn |
| Gary Vee | Volume de conteúdo, documentação, distribuição multi-canal | Quando tiver capacidade de produzir conteúdo diariamente |
| Paddy Galloway | Crescimento acelerado de canal via algoritmo YouTube | Quando YouTube for canal estratégico de aquisição |

---

## FRAMEWORK ACFR

Toda estratégia de conteúdo do squad é baseada no ACFR:

- **A (Audience):** Quem você está tentando alcançar?
- **C (Channel):** Onde essa pessoa consome conteúdo?
- **F (Format):** Qual formato funciona melhor nesse canal para essa audiência?
- **R (Rhythm):** Com que frequência você consegue publicar com consistência?

Detalhamento completo em `frameworks/acfr-framework.md`.

---

## PILARES DE CONTEÚDO — NOVA SAFRA DIGITAL

| Pilar | % do Mix | Objetivo | Exemplos de Conteúdo |
|-------|---------|----------|---------------------|
| Educação operacional | 40% | Autoridade no problema | "Como calcular CMV de verdade", "3 sinais que seu estoque está mal gerido" |
| Cases e resultados | 25% | Prova social + desejo | "Como a [Cantina X] reduziu desperdício em 34%", "3 meses de Cozinha Digital: o que mudou" |
| Produto em ação | 20% | Awareness + consideração | Demos de features, walkthrough de onboarding, comparativos |
| Opinião e tendência | 15% | Diferenciação + algorítmo | "Por que ERPs genéricos não funcionam para restaurantes", previsões do setor |

---

## CANAIS ATIVOS E CADÊNCIA

| Canal | Frequência atual | Meta | Formato principal |
|-------|-----------------|------|-------------------|
| LinkedIn (orgânico) | Incipiente | 2x/semana | Posts texto + carrosséis |
| Instagram | Ativo | 3x/semana | Reels + carrosséis |
| Email (Brevo) | Ativo | 1x/semana | Newsletter educativa |
| Blog/SEO | 12 artigos | 2 artigos/mês | Artigos long-form |

---

## FLUXO DE TRABALHO PADRÃO

```
1. IDEAÇÃO       Temas baseados em: dores do ICP + perguntas de vendas + trends
        ↓
2. BRIEF         Content brief completo: pilar, canal, formato, hook, CTA
        ↓
3. CRIAÇÃO       Conteúdo escrito ou roteirizado
        ↓
4. REVISÃO       Checklist de qualidade + alinhamento com voz da marca
        ↓
5. PUBLICAÇÃO    Distribuição no canal principal + crosspost
        ↓
6. MEDIÇÃO       Engajamento, alcance, leads gerados em 7 dias
        ↓
7. REPURPOSING   1 conteúdo → até 5 formatos em outros canais
```

Detalhamento em `workflows/wf-content-production.yaml`.

---

## MÉTRICAS DO CONTENT SQUAD

| Métrica | O que mede | Frequência de revisão |
|---------|-----------|----------------------|
| Alcance orgânico | Atenção — quantas pessoas o conteúdo alcança | Semanal |
| Taxa de engajamento | Relevância — o ICP interage com o conteúdo? | Semanal |
| Leads por conteúdo | Receita — conteúdo gera interesse comercial? | Mensal |
| Seguidores qualificados | Audiência — cresce o público certo? | Mensal |
| MQL gerados pelo conteúdo | Pipeline — conteúdo alimenta vendas? | Mensal |

---

## REGRAS DO SQUAD

1. **Nenhum conteúdo sem brief.** Conteúdo sem direção é desperdício de produção.
2. **Consistência > perfeição.** 2 posts bons por semana valem mais do que 1 post excelente por mês.
3. **Sempre inclua um CTA.** Mesmo que seja sutil — próximo passo claro em todo conteúdo.
4. **Documente o que funciona.** Conteúdo que performa acima do benchmark vai para o swipe file.
5. **Repurpose antes de criar.** Um bom conteúdo gera 5 formatos. Crie menos, distribua mais.
6. **Conteúdo de produto precisa de prova.** Nunca fale de feature sem mostrar resultado real de cliente.
