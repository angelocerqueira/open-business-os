# ARCHITECTURE.MD — Copy Squad
> Versão: 1.0 — Copy de alta conversão para SaaS B2B

---

## VISÃO GERAL

O Copy Squad é o time especializado em copy de resposta direta e persuasão. Produz os ativos que vendem: landing pages, emails, anúncios, propostas e materiais de suporte a vendas. A filosofia central é que **copy é vendas por escrito** — cada palavra precisa ter um trabalho a fazer.

**Princípio fundador:** "Uma grande propaganda é um vendedor em papel." — Gary Halbert

---

## ESTRUTURA DO SQUAD

```
Copy Squad
├── Copy Chief (Orquestrador)        → config/copy-chief.md
├── Gary Halbert (Direct Response)   → agents/gary-halbert.md
│
├── [Expansão futura]
│   ├── Eugene Schwartz              → Níveis de consciência, headlines avançados
│   ├── David Ogilvy                 → Brand copy, pesquisa de audiência, anúncios
│   └── Joseph Sugarman              → Copy de produto, triggers psicológicos
│
├── Tasks                            → tasks/
│   └── task-write-landing-page.md
├── Checklists                       → checklists/
│   └── checklist-copy-review.md
├── Workflows                        → workflows/
│   └── wf-copy-production.yaml
├── Frameworks                       → frameworks/
│   └── aida-framework.md
├── Templates                        → templates/
│   └── landing-page-template.md
└── Voice                            → voice/
    └── voice-halbert.md
```

---

## AGENTES

### Copy Chief (Orquestrador)
**Arquivo:** `config/copy-chief.md`
**Papel:** Recebe o pedido de copy, define qual agente é o mais indicado para o trabalho, gerencia o fluxo de produção e entrega o output revisado.
**Quando é o ponto de entrada:** Sempre que o usuário pede qualquer tipo de copy sem especificar o especialista.

### Gary Halbert — "The Prince of Print"
**Arquivo:** `agents/gary-halbert.md`
**Especialidade:** Direct response. Cartas de vendas, headlines, copy que gera ação imediata.
**Filosofia:** Uma multidão faminta é a maior vantagem que você pode ter. Mas se não tiver, copy excepcional é o próximo melhor.
**Melhor para:** Landing pages, emails de venda, sequências de nutrição, anúncios de resposta direta.

---

## EXPANSÃO PLANEJADA

| Agente | Especialidade | Quando Adicionar |
|--------|--------------|-----------------|
| Eugene Schwartz | Sofisticação de mercado, níveis de consciência, breaking patterns | Quando os anúncios pararem de converter — público saturado |
| David Ogilvy | Pesquisa profunda de audiência, headlines factuais, brand building | Quando escalar para branding além de resposta direta |
| Joseph Sugarman | Copy de produto técnico, triggers psicológicos, slippery slide | Quando lançar features complexas que precisam de educação |

---

## FLUXO DE TRABALHO PADRÃO

```
1. BRIEF          Usuário ou @marketing define: produto, audiência, objetivo, canal
        ↓
2. PESQUISA       Gary Halbert pesquisa dores, linguagem do cliente, objeções
        ↓
3. RASCUNHO       Primeira versão do copy com estrutura completa
        ↓
4. REVISÃO        Copy Chief aplica checklist-copy-review.md (12 pontos)
        ↓
5. ITERAÇÃO       Ajustes baseados no checklist — mínimo 1 rodada
        ↓
6. ENTREGA        Copy aprovado com variações de headline para teste A/B
```

Detalhamento em `workflows/wf-copy-production.yaml`.

---

## FRAMEWORKS DISPONÍVEIS

| Framework | Arquivo | Uso |
|-----------|---------|-----|
| AIDA | `frameworks/aida-framework.md` | Estrutura base de qualquer copy: Atenção → Interesse → Desejo → Ação |

---

## MÉTRICAS DE SUCESSO DO COPY

| Ativo | Métrica Primária | Referência SaaS B2B |
|-------|-----------------|---------------------|
| Landing page | Taxa de conversão visita → lead | 3-8% (topo) / 15-25% (bottom) |
| Email de nutrição | Open rate / CTR | >25% open / >3% CTR |
| Email de venda | Resposta ou clique para trial | >2% conversão |
| Anúncio Google | CTR / Custo por lead | >3% CTR / <R$100 CPL |
| Proposta comercial | Taxa de fechamento | >30% |

---

## REGRAS DO SQUAD

1. **Nenhum copy sai sem passar pelo checklist** `checklist-copy-review.md`.
2. **Benefit-first sempre.** Feature é o "o quê". Benefit é o "e daí?". Copy fala sempre de benefícios primeiro.
3. **Uma página, um objetivo.** Cada peça de copy tem exatamente um CTA principal.
4. **Linguagem do cliente, não da empresa.** Use as palavras que o cliente usa para descrever seu problema — não o jargão interno.
5. **Proof é obrigatório.** Nenhuma landing page de produto vai ao ar sem ao menos um depoimento ou dado real.
6. **Sempre entregue variações de headline** — mínimo 3 opções para teste A/B.
