# Business OS — Sistema Operacional para Empresas com IA

> Gerencie sua empresa com agentes de IA especializados, rodando direto no Claude Code.

---

## O Problema

A maioria das empresas ainda gere decisões pelo WhatsApp, processos em planilhas e conhecimento na cabeça das pessoas. Quando alguém sai, leva junto tudo o que sabia. Quando a empresa cresce, o fundador vira o gargalo — porque é ele quem sabe como cada coisa funciona.

Não é falta de ferramenta. É falta de sistema.

---

## O que é isso

Business OS é um sistema operacional completo para sua empresa, rodando dentro do Claude Code. São 8 áreas de negócio — cada uma com agentes de IA especializados que pensam como os melhores do mundo naquela função.

Não é um chatbot. É um sistema estruturado: agentes com papéis definidos, tasks executáveis, workflows cross-área e frameworks prontos para uso. Você pergunta, o orquestrador identifica quais áreas estão envolvidas, ativa os agentes certos e entrega diagnóstico, recomendação e próximos passos — tudo integrado.

---

## Como funciona

```
Você → Claude Code → @orquestrador → Área(s) envolvida(s)
                          ↓
              Diagnóstico + Recomendação + Próximos Passos
```

Você faz uma pergunta de negócio. O `@orquestrador` lê o contexto da sua empresa (`context.md`), identifica se é uma questão de 1 área ou cross-funcional, ativa os agentes relevantes e devolve uma resposta integrada com nível de confiança e riscos sinalizados.

---

## O que vem dentro

| Área | O que faz | Squad | Agentes |
|------|-----------|-------|---------|
| Comercial | Pipeline, qualificação, fechamento | Commercial Squad | Sales Chief + Chet Holmes |
| Financeiro | Métricas SaaS, pricing, cenários | Financial Squad | CFO Chief + Damodaran |
| Marketing | Posicionamento, copy, conteúdo | Copy + Content Squads | Copy Chief + Halbert, Content Strategist + Hormozi |
| Produto | Discovery, roadmap, priorização | Product Squad | Product Strategist + Teresa Torres |
| Gestão | Processos, automação, OKRs | OPS Squad | OPS Strategist + Tiago Forte |
| Liderança | Cultura, contratação, pessoas | — | Agente direto |
| Customer Success | Retenção, onboarding, expansão | CS Squad | CS Strategist + Lincoln Murphy |
| Advisory Board | Decisões estratégicas cross-área | — | Strategic Advisor + Drucker + Horowitz |

Além dos agentes: 3 workflows cross-área (venda end-to-end, health check mensal, lançamento de produto), templates reutilizáveis, gerenciamento de estado da empresa e registro de decisões.

---

## Início rápido

```bash
git clone https://github.com/angelocerqueira/business-os.git
cd business-os

# Renomeie context.example.md para context.md e preencha com os dados da sua empresa
cp context.example.md context.md

# Abra a pasta no Claude Code e converse com o @orquestrador
```

O arquivo `context.md` é o cérebro do sistema — nele ficam os dados reais da sua empresa (receita, time, produtos, metas, restrições). Todos os agentes consultam esse arquivo antes de responder.

---

## Gerar pra sua empresa

```bash
npx create-business-os
```

O gerador faz 8 perguntas sobre sua empresa (nome, setor, modelo de negócio, métricas, time, produtos, metas e restrições) e gera um Business OS completo com seus dados já preenchidos no `context.md`. Nenhuma configuração adicional necessária.

Para testar com o exemplo incluso:

```bash
npx create-business-os --defaults
```

---

## Exemplo incluso

O repositório vem com a **Nova Safra Digital** como empresa de exemplo — um SaaS de gestão para restaurantes com 12 clientes, R$18k MRR e 85 leads no pipeline. Todos os agentes estão funcionais e o `context.example.md` está preenchido com dados realistas.

Você pode abrir no Claude Code agora e interagir com os agentes imediatamente, sem configurar nada. Bom ponto de partida para entender como o sistema funciona antes de adaptar para a sua empresa.

---

## Estrutura de pastas

```
business-os/
├── CLAUDE.md                  # Orquestrador — ponto de entrada
├── context.md                 # Dados da sua empresa (você preenche)
├── context.example.md         # Exemplo: Nova Safra Digital
├── comercial/
│   ├── CLAUDE.md
│   └── commercial-squad/      # Agentes, tasks, workflows
├── financeiro/
│   ├── CLAUDE.md
│   └── financial-squad/
├── marketing/
│   ├── CLAUDE.md
│   ├── copy-squad/
│   └── content-squad/
├── produto/
│   ├── CLAUDE.md
│   └── product-squad/
├── gestao/
│   ├── CLAUDE.md
│   └── ops-squad/
├── lideranca/
│   └── CLAUDE.md
├── customer-success/
│   ├── CLAUDE.md
│   └── cs-squad/
├── advisory-board/
│   └── CLAUDE.md
├── workflows/                 # 3 workflows cross-área
├── templates/                 # Templates base reutilizáveis
├── decisions/                 # Registro de decisões
├── state/                     # Estado atual + sessões
└── memory/                    # Padrões e aprendizados
```

---

## Como expandir

O sistema foi desenhado para crescer junto com a empresa. Algumas extensões comuns:

**Adicionar um agente a um squad existente:** crie um arquivo em `/{area}/{squad}/agents/` seguindo o padrão dos agentes já existentes (identidade, escopo, skills, formato de saída). Declare o agente no `CLAUDE.md` da área.

**Adicionar uma nova task:** crie um arquivo em `/{area}/{squad}/tasks/` usando o template em `/templates/task-template.md`. Tasks seguem o padrão: objetivo, contexto necessário, passo a passo, checklist de validação e formato de entrega.

**Criar um novo squad do zero:** veja `/comercial/commercial-squad/` ou `/gestao/ops-squad/` como referência de arquitetura. Um squad mínimo precisa de: 1 agente orquestrador, pelo menos 2 especialistas, 1 arquivo de config e as tasks/workflows do domínio.

---

## Quem fez

Criado por **Ângelo Cerqueira** — constrói empresas de tecnologia com IA e ensina outros a fazer o mesmo.

Quer uma versão do Business OS customizada para o seu negócio? A **Sollertis** oferece implementação sob medida via **Mapa de IA** (mapeamento de processos por departamento) e **Super Agentes** (implementação completa). Se fizer sentido, é só chegar.

---

## Licença

[CC BY-SA 4.0](LICENSE) — use livremente, dê crédito ao projeto original e distribua derivados sob a mesma licença.
