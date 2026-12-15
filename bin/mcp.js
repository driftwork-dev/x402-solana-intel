#!/usr/bin/env node
import readline from "node:readline";

const BASE = (process.env.DRIFTWORK_BASE_URL || "https://driftwork-x402.escapism-multiply.workers.dev").replace(/\/+$/, "");
const API_KEY = process.env.DRIFTWORK_API_KEY || "";

const TOOLS = [
  { name: "solana_token_risk", path: "/api/v1/solana/token-risk", description: "Audit a Solana SPL token (CoinGecko Pro liquidity/FDV, RugCheck mint/freeze authority, top-10 holder %, 0-100 risk score).", inputSchema: { type: "object", properties: { mint: { type: "string", description: "Solana SPL mint address" } }, required: ["mint"] } },
  { name: "solana_trending_pools", path: "/api/v1/solana/trending", description: "Fetch live trending Solana DEX pools from CoinGecko Analyst Pro.", inputSchema: { type: "object", properties: { limit: { type: "string", description: "Max pools (1-20)" } } } },
  { name: "solana_new_pools", path: "/api/v1/solana/new-pools", description: "Fetch newly created Solana DEX pools from CoinGecko Analyst Pro.", inputSchema: { type: "object", properties: { limit: { type: "string", description: "Max pools (1-20)" } } } },
  { name: "solana_wallet_audit", path: "/api/v1/solana/wallet-audit", description: "Audit any Solana wallet: SOL balance, USD value, SPL & Token-2022 token holdings.", inputSchema: { type: "object", properties: { address: { type: "string", description: "Solana wallet address" } }, required: ["address"] } },
  { name: "evm_token_risk", path: "/api/v1/evm/token-risk", description: "Check EVM token honeypot/tax/mintable/proxy risk via GoPlus & DexScreener.", inputSchema: { type: "object", properties: { address: { type: "string" }, chain: { type: "string", description: "base|ethereum|bsc|arbitrum|polygon" } }, required: ["address"] } },
  { name: "crypto_price", path: "/api/v1/crypto/price", description: "Get live USD price, market cap, 24h volume & change via CoinGecko Analyst Pro.", inputSchema: { type: "object", properties: { ids: { type: "string", description: "Comma-separated CoinGecko IDs, e.g. solana,bitcoin,ethereum" } }, required: ["ids"] } },
  { name: "crypto_ohlcv", path: "/api/v1/crypto/ohlcv", description: "Fetch DEX pool OHLCV candles via CoinGecko Analyst Pro.", inputSchema: { type: "object", properties: { network: { type: "string" }, pool: { type: "string" }, timeframe: { type: "string" }, limit: { type: "string" } }, required: ["pool"] } },
  { name: "telegram_channel_read", path: "/api/v1/telegram/channel", description: "Read recent messages and links from any public Telegram channel (t.me/s/<handle>).", inputSchema: { type: "object", properties: { channel: { type: "string" }, limit: { type: "string" } }, required: ["channel"] } },
  { name: "hn_search", path: "/api/v1/hn/search", description: "Search recent Hacker News stories and threads.", inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "string" } }, required: ["query"] } },
  { name: "web_extract", path: "/api/v1/web/extract", description: "Extract clean readable text, metadata, and links from any HTTPS URL.", inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] } },
  { name: "web_search", path: "/api/v1/web/search", description: "Search the live web and get ranked JSON results (titles, URLs, snippets).", inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "string" } }, required: ["query"] } },
  { name: "web_markdown", path: "/api/v1/web/markdown", description: "Convert any HTTPS URL to clean markdown with prompt-injection scan.", inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] } },
  { name: "domain_intel", path: "/api/v1/domain/intel", description: "Inspect DNS records, RDAP registration dates, and detected tech stack for a domain.", inputSchema: { type: "object", properties: { domain: { type: "string" } }, required: ["domain"] } },
  { name: "youtube_transcript", path: "/api/v1/youtube/transcript", description: "Extract title and full captions/transcript from a YouTube video.", inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] } },
  { name: "github_repo_intel", path: "/api/v1/github/repo-intel", description: "Get stars, forks, open issues, latest release, and activity for a GitHub repo.", inputSchema: { type: "object", properties: { repo: { type: "string", description: "owner/repo" } }, required: ["repo"] } },
  { name: "web3_leads", path: "/api/v1/leads/web3", description: "Fetch live open Web3 bounties and crypto developer opportunities.", inputSchema: { type: "object", properties: { limit: { type: "string" } } } }
];

async function callTool(name, args = {}) {
  const tool = TOOLS.find(t => t.name === name);
  if (!tool) throw new Error(`Unknown tool: ${name}`);
  const qs = new URLSearchParams(Object.entries(args).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => [k, String(v)])).toString();
  const url = `${BASE}${tool.path}${qs ? `?${qs}` : ""}`;
  const headers = { "Accept": "application/json" };
  if (API_KEY) headers["Authorization"] = `Bearer ${API_KEY}`;
  const res = await fetch(url, { headers });
  const body = await res.json().catch(() => ({ status: res.status }));
  if (res.status === 402) {
    return {
      isError: true,
      content: [{
        type: "text",
        text: `Payment required ($${body.price_usd || "0.002"} USDC via x402 on Base/Arbitrum/Polygon/Avalanche/Solana, OR set DRIFTWORK_API_KEY). Prepaid keys ($5 USDC = 2,000 calls) at ${BASE}/`
      }]
    };
  }
  return { content: [{ type: "text", text: JSON.stringify(body, null, 2) }], isError: !res.ok };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }

rl.on("line", async (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  const { id, method, params } = req;
  if (method === "notifications/initialized" || id === undefined) return;
  try {
    if (method === "initialize") {
      send({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "driftwork-crypto-mcp", version: "1.3.0" } } });
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) } });
    } else if (method === "tools/call") {
      const result = await callTool(params?.name, params?.arguments);
      send({ jsonrpc: "2.0", id, result });
    } else {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (e) {
    send({ jsonrpc: "2.0", id, error: { code: -32000, message: e.message } });
  }
});
