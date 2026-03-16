# Architecture

## Overview

OpenDrip connects GitHub contribution data with Stellar payments and Drips funding streams.

```
GitHub API → Metrics → Reputation Score → Payment Distribution
                                              ↓
                              Stellar (XLM payments) + Drips (streams)
```

## Packages

- `stellar` — wallet, payments, transactions via Stellar SDK
- `drips` — funding streams and project pools
- `github` — contribution tracking and scoring
- `payments` — revenue distribution and treasury
- `reputation` — contributor scoring engine

## Flow

1. GitHub metrics are fetched per contributor
2. Reputation scores are calculated
3. Treasury funds are distributed proportionally via Stellar
4. Drips streams provide continuous payment flow
