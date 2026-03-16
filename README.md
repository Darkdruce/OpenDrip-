# OpenDrip

Open-source funding infrastructure for continuous payments to contributors using Stellar and Drips.

OpenDrip tracks GitHub contributions and streams funds to developers based on their impact on a project.

## How it works

1. Connect your GitHub repo
2. OpenDrip scores contributors based on commits, PRs, and issues
3. Funds are distributed automatically via Stellar payments and Drips streams

## Packages

| Package | Description |
|---|---|
| `stellar` | Wallet creation, payments, transactions |
| `drips` | Funding streams and project pools |
| `github` | Contribution tracking and scoring |
| `payments` | Revenue distribution and treasury |
| `reputation` | Contributor reputation scoring |

## Getting started

```bash
npm install
cp config/.env.example config/.env
npm run deploy
```
