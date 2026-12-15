# DriftWork x402 & MCP Crypto Intelligence Gateway

**Live Endpoint:** https://driftwork-x402.escapism-multiply.workers.dev  
**x402scan Listing:** https://www.x402scan.com/server/4bbd61de-f349-4396-af4d-e3762dee4181

Pay-per-call **x402 v1/v2** API (Base & Solana USDC) and **MCP Server** powered by **CoinGecko Analyst Pro**, **RugCheck**, **GoPlus**, and **Solana RPC**.

## 12 Live Tools / Endpoints

| Endpoint | MCP Tool | Price | Description |
|---|---|---|---|
| `/api/v1/solana/token-risk` | `solana_token_risk` | $0.01 | Solana SPL token risk audit (CoinGecko Pro + RugCheck + DexScreener) |
| `/api/v1/solana/trending` | `solana_trending_pools` | $0.005 | Top trending Solana DEX pools (CoinGecko Pro) |
| `/api/v1/solana/new-pools` | `solana_new_pools` | $0.005 | Newly launched Solana DEX pools (CoinGecko Pro) |
| `/api/v1/solana/wallet-audit` | `solana_wallet_audit` | $0.01 | Solana wallet SOL + SPL + Token-2022 holdings audit |
| `/api/v1/evm/token-risk` | `evm_token_risk` | $0.01 | EVM token honeypot & tax check (Base/ETH/BSC/ARB/Polygon) |
| `/api/v1/crypto/price` | `crypto_price` | $0.003 | Multi-token USD prices, market cap, 24h volume & change |
| `/api/v1/crypto/ohlcv` | `crypto_ohlcv` | $0.005 | DEX pool OHLCV candles (minute/hour/day) |
| `/api/v1/telegram/channel` | `telegram_channel_read` | $0.005 | Public Telegram channel JSON feed (`t.me/s/<handle>`) |
| `/api/v1/hn/search` | `hn_search` | $0.003 | Hacker News live search & threads |
| `/api/v1/web/extract` | `web_extract` | $0.005 | Clean text, title, metadata & links from HTTPS URLs |
| `/api/v1/github/repo-intel` | `github_repo_intel` | $0.005 | GitHub repository stars, issues, releases & activity |
| `/api/v1/leads/web3` | `web3_leads` | $0.005 | Live open Web3 bounties & developer opportunities |

## Use in Claude Desktop / Cursor / Windsurf (MCP)

```json
{
  "mcpServers": {
    "driftwork-crypto": {
      "command": "npx",
      "args": ["-y", "github:driftwork-dev/x402-solana-intel"],
      "env": {
        "DRIFTWORK_API_KEY": "dw_your_key_from_checkout"
      }
    }
  }
}
```

Or get a prepaid API key ($5 USDC = 2,000 calls, $19 USDC = 15,000 calls) instantly on Base or Solana at https://driftwork-x402.escapism-multiply.workers.dev.

## Glama MCP Connector

[![DriftWork Crypto Intel MCP connector](https://glama.ai/mcp/connectors/io.github.driftwork-dev/x402-solana-intel/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.driftwork-dev/x402-solana-intel)

Remote Streamable HTTP endpoint: `https://driftwork-x402.escapism-multiply.workers.dev/mcp`
