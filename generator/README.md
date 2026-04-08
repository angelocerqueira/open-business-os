# Business OS Generator

CLI that generates a complete Business OS for your company by substituting your data into the template files.

## Requirements

- Node.js >= 18.0.0

## Usage

### Interactive (recommended)

```bash
npx create-business-os
```

Answers 8 questions about your company and generates a customised Business OS in `./{company-slug}-os/`.

### With defaults (Nova Safra Digital example data)

```bash
npx create-business-os --defaults
```

Generates a Business OS using the fictional Nova Safra Digital data — useful for exploring the structure before filling in your own.

## What it generates

A complete directory with 97 files organised across 8 areas:

```
{company}-os/
├── CLAUDE.md                  # Root orchestrator agent
├── context.example.md         # Company context template
├── advisory-board/            # 24 strategic advisors
├── comercial/                 # Commercial Squad (21 agents)
├── customer-success/          # CS Squad (6 agents)
├── financeiro/                # Financial Squad (18 agents)
├── gestao/                    # OPS Squad (6 agents)
├── lideranca/                 # Leadership agent
├── marketing/                 # Copy Squad (25) + Content Squad (6)
├── produto/                   # Product Squad (6 agents)
├── decisions/                 # Example decision logs
├── state/                     # Current state + session examples
├── templates/                 # Reusable task/workflow templates
├── workflows/                 # 3 cross-area business workflows
└── memory/                    # Persistent memory directory
```

## Questions asked

1. Company name
2. Sector / market
3. Main product name
4. Main product description
5. Team size
6. Current MRR in R$
7. 12-month MRR target
8. Average monthly ticket

## After generation

1. `cd {company-slug}-os`
2. Copy `context.example.md` to `context.md` and fill in your real company data
3. Open the project in Claude Code (`claude .`) to start using the agents
4. Read `CLAUDE.md` at the root to understand the agent system
