# DriftWork x402 Solana & Crypto Intelligence API

Live **x402 v2** pay-per-call API accepting **USDC on Base (`eip155:8453`)** and **Solana (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`)** via [PayAI Facilitator](https://facilitator.payai.network), powered by CoinGecko Analyst Pro, RugCheck, and Solana RPC.

- **Base URL:** `https://driftwork-x402.escapism-multiply.workers.dev`
- **Discovery Manifest:** `https://driftwork-x402.escapism-multiply.workers.dev/.well-known/x402`
- **OpenAPI 3.1 Spec:** `https://driftwork-x402.escapism-multiply.workers.dev/openapi.json`

## Endpoints

| Endpoint | Price | Description |
|---|---|---|
| `GET /api/v1/solana/token-risk?mint=<MINT>` | `$0.01 USDC` | CoinGecko Pro FDV/liquidity/volume + RugCheck mint/freeze authority audit + 0–100 risk score |
| `GET /api/v1/solana/trending?limit=10` | `$0.005 USDC` | CoinGecko Pro live Solana trending DEX pools |
| `GET /api/v1/solana/new-pools?limit=10` | `$0.005 USDC` | Freshly launched Solana DEX pools & liquidity depth |
| `GET /api/v1/solana/wallet-audit?address=<ADDR>` | `$0.01 USDC` | SOL + SPL + Token-2022 balances & USD valuation |
| `GET /api/v1/crypto/price?ids=bitcoin,ethereum,solana` | `$0.001 USDC` | CoinGecko Pro spot prices, market cap, 24h volume & change |
| `GET /api/v1/leads/web3?limit=15` | `$0.005 USDC` | Open paid Web3 bounties & crypto gigs feed |

## Also Available in Telegram
- **[@DriftGuardRadarBot](https://t.me/DriftGuardRadarBot)** — Free Solana token risk scanner & PRO real-time price/liquidity alerts
- **[@ChannelLeadRadarBot](https://t.me/ChannelLeadRadarBot)** — Real-time Telegram/HN/GitHub/RSS keyword lead alerts
