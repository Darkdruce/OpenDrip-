# API Reference

Base URL: `http://localhost:3001`

---

## Health Check

```
GET /health
```

**Response:**
```json
{ "status": "ok" }
```

---

## Contributors

### Get scored contributors for a repo

```
GET /contributors/:owner/:repo
```

Fetches GitHub contribution metrics for the given repo, scores each contributor, and returns them ranked by score.

**Parameters:**

| Name | In | Type | Required | Description |
|---|---|---|---|---|
| `owner` | path | string | yes | GitHub org or username |
| `repo` | path | string | yes | Repository name |

**Response `200`:**
```json
[
  {
    "login": "alice",
    "commits": 50,
    "mergedPRs": 10,
    "issuesResolved": 5,
    "docsContributions": 0,
    "score": 95,
    "share": 0.503
  },
  {
    "login": "ben",
    "commits": 20,
    "mergedPRs": 5,
    "issuesResolved": 8,
    "docsContributions": 0,
    "score": 51,
    "share": 0.270
  }
]
```

**Error `500`:**
```json
{ "error": "reason string" }
```

---

## Pools

### List all pools

```
GET /pools
```

**Response `200`:**
```json
[
  {
    "id": "uuid",
    "project": "my-repo",
    "balance": 5000,
    "contributors": []
  }
]
```

---

### Create a pool

```
POST /pools
```

**Body:**
```json
{ "project": "my-repo" }
```

**Response `201`:**
```json
{
  "id": "uuid",
  "project": "my-repo",
  "balance": 0,
  "contributors": []
}
```

**Error `400`:**
```json
{ "error": "project is required" }
```

---

### Fund a pool

```
POST /pools/:id/fund
```

**Body:**
```json
{ "amount": 5000 }
```

**Response `200`:**
```json
{
  "id": "uuid",
  "project": "my-repo",
  "balance": 5000,
  "contributors": []
}
```

**Error `404`:**
```json
{ "error": "Pool not found" }
```

---

## Payments

### Distribute funds to contributors

```
POST /payments/distribute
```

Fetches GitHub metrics for the repo, scores contributors, and sends proportional XLM payments via Stellar.

**Body:**

| Field | Type | Required | Description |
|---|---|---|---|
| `owner` | string | yes | GitHub org or username |
| `repo` | string | yes | Repository name |
| `totalAmountXLM` | number | yes | Total XLM to distribute |
| `senderSecret` | string | yes | Stellar secret key of the treasury account |

```json
{
  "owner": "my-org",
  "repo": "my-repo",
  "totalAmountXLM": 1000,
  "senderSecret": "S..."
}
```

**Response `200`:**
```json
{
  "summary": [
    {
      "contributor": "alice",
      "share": "50.30%",
      "amountXLM": "503.0000000",
      "hourlyRateXLM": "0.6986111"
    }
  ],
  "results": [
    { "contributor": "alice", "amount": "503.0000000", "success": true },
    { "contributor": "ben", "amount": "270.0000000", "success": true }
  ]
}
```

**Error `400`:**
```json
{ "error": "owner, repo, totalAmountXLM, senderSecret are required" }
```

**Error `500`:**
```json
{ "error": "reason string" }
```

---

## Scoring Formula

Contribution scores are calculated as:

```
score = (commits × 1) + (mergedPRs × 3) + (issuesResolved × 2) + (docsContributions × 1.5)
share = contributor_score / total_score_of_all_contributors
```

Payment amount per contributor:
```
amount = totalAmountXLM × share
hourlyRate = amount / (30 × 24)
```
