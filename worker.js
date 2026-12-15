const EVM_PAY_TO = "0x2F3D6ee848dc5Db584e880D448C5967e46D8DF8D";
const SOL_PAY_TO = "36vJZHwJcf96774FWdtLKJrMmEx69Q8jwsvMVp5iNkfs";
const BASE_USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const SOL_USDC = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const PAYAI_FACILITATOR = "https://facilitator.payai.network";
const PAYAI_SOL_FEE_PAYER = "CjNFTjvBhbJJd2B5ePPMHRLx1ELZpa8dwQgGL727eKww";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, PAYMENT-SIGNATURE, X-PAYMENT, Authorization",
  "Access-Control-Expose-Headers": "PAYMENT-REQUIRED, X-PAYMENT-REQUIRED-V1, PAYMENT-RESPONSE, X-PAYMENT-RESPONSE",
  "Cache-Control": "private, no-store"
};

const ROUTES = {
  "/api/v1/solana/token-risk": {
    name: "Solana SPL Token Safety & Risk Audit",
    description: "Real-time Solana SPL token due diligence: CoinGecko Pro FDV/liquidity/volume, RugCheck mint & freeze authority audit, top-10 holder concentration, and 0-100 risk verdict.",
    category: "crypto",
    tags: ["solana", "token-risk", "rugcheck", "coingecko", "defi", "x402"],
    amountAtomic: "1500",
    priceUsd: 0.0015,
    queryParams: { mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263" },
    exampleOutput: { mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", symbol: "BONK", risk_score: 5, verdict: "LOW_RISK", liquidity_usd: 4200000 }
  },
  "/api/v1/solana/trending": {
    name: "Solana Trending DEX Pools (CoinGecko Pro)",
    description: "Live top trending Solana DEX liquidity pools powered by CoinGecko Analyst Pro: pool price, 24h volume, liquidity USD, 1h/24h price change, and DEX venue.",
    category: "crypto",
    tags: ["solana", "dex", "trending", "coingecko", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { limit: "15" },
    exampleOutput: { network: "solana", count: 15, pools: [{ name: "SOL / USDC", dex: "raydium", volume_24h_usd: 45000000 }] }
  },
  "/api/v1/solana/new-pools": {
    name: "Solana Newly Launched Pools Feed",
    description: "Freshly created Solana DEX liquidity pools from CoinGecko Analyst Pro with reserve liquidity, FDV, 1h volume, and buy/sell transaction pressure.",
    category: "crypto",
    tags: ["solana", "new-pools", "memecoins", "coingecko", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { limit: "15" },
    exampleOutput: { network: "solana", count: 15, pools: [{ name: "TOKEN / SOL", liquidity_usd: 25000 }] }
  },
  "/api/v1/solana/wallet-audit": {
    name: "Solana Wallet SPL & Risk Audit",
    description: "Audit any Solana wallet address: live SOL balance, SPL & Token-2022 holdings, USD valuation via CoinGecko Pro, and top token concentration.",
    category: "crypto",
    tags: ["solana", "wallet", "portfolio", "audit", "x402"],
    amountAtomic: "1500",
    priceUsd: 0.0015,
    queryParams: { address: "5Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1" },
    exampleOutput: { address: "5Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1", sol_balance: 34.5, token_accounts: 12 }
  },
  "/api/v1/crypto/price": {
    name: "Multi-Token Live Price & Market Stats (CoinGecko Pro)",
    description: "Real-time USD price, 24h % change, market cap, and 24h volume for up to 25 CoinGecko token IDs powered by CoinGecko Analyst Pro.",
    category: "crypto",
    tags: ["crypto", "prices", "coingecko", "market-data", "x402"],
    amountAtomic: "1500",
    priceUsd: 0.0015,
    queryParams: { ids: "solana,bitcoin,ethereum,jupiter-exchange-solana,bonk" },
    exampleOutput: { prices: { solana: { usd: 140.5, usd_24h_change: 2.4 } } }
  },
  "/api/v1/leads/web3": {
    name: "Live Web3 Bounties & Crypto Jobs Feed",
    description: "Real-time structured JSON feed of open paid Web3 bounties, security competitions, and crypto developer tasks aggregated across public listings.",
    category: "data",
    tags: ["web3", "bounties", "jobs", "solana", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { limit: "20" },
    exampleOutput: { count: 20, opportunities: [{ title: "Solana Bounty", reward_usd: 500, source: "superteam" }] }
  },
  "/api/v1/evm/token-risk": {
    name: "EVM Token Honeypot & Security Audit (Base/ETH/BSC/ARB)",
    description: "Real-time EVM ERC-20 token security audit via GoPlus & DexScreener: honeypot check, buy/sell taxes, owner/mintable/proxy flags, LP lock status, and 0-100 risk score.",
    category: "crypto",
    tags: ["evm", "base", "ethereum", "token-risk", "honeypot", "security", "x402"],
    amountAtomic: "1500",
    priceUsd: 0.0015,
    queryParams: { address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", chain: "base" },
    exampleOutput: { chain: "base", address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", symbol: "USDC", is_honeypot: false, risk_score: 0 }
  },
  "/api/v1/web/extract": {
    name: "Web URL Clean Text & Metadata Extractor",
    description: "Fetch any public HTTPS webpage and extract clean readable text, page title, meta description, canonical URL, and top outbound links for AI agents.",
    category: "tools/search",
    tags: ["web", "scraper", "markdown", "extractor", "ai-agents", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { url: "https://driftwork-dev.github.io/driftguard-radar/" },
    exampleOutput: { url: "https://example.com", title: "Example", text_length: 1200, text: "..." }
  },
  "/api/v1/github/repo-intel": {
    name: "GitHub Repository Health & Activity Intel",
    description: "Analyze any public GitHub repository: stars, forks, open issues, primary language, latest release tag, recent push timestamp, and license.",
    category: "data",
    tags: ["github", "open-source", "developer-tools", "analytics", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { repo: "solana-labs/solana" },
    exampleOutput: { repo: "solana-labs/solana", stars: 13500, open_issues: 500, language: "Rust" }
  },
  "/api/v1/telegram/channel": {
    name: "Public Telegram Channel Reader",
    description: "Read recent messages, timestamps, outbound links, and media URLs from any public Telegram channel (t.me/s/<handle>) as structured JSON.",
    category: "tools/search",
    tags: ["telegram", "social", "osint", "scraper", "ai-agents", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { channel: "web3hiring", limit: "15" },
    exampleOutput: { channel: "web3hiring", count: 15, messages: [{ id: "123", date: "2026-12-15T08:49:31Z", text: "..." }] }
  },
  "/api/v1/crypto/ohlcv": {
    name: "DEX Pool OHLCV Candles (CoinGecko Pro)",
    description: "Fetch hourly/minute/daily OHLCV candles for any Solana, Base, Ethereum, BSC, or Arbitrum DEX pool via CoinGecko Analyst Pro.",
    category: "crypto",
    tags: ["ohlcv", "candles", "dex", "coingecko", "trading", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { network: "solana", pool: "58oQChx4yWmvKdwLLZzBi4ChoCc2fqCUWBkwMihLYQo2", timeframe: "hour", limit: "24" },
    exampleOutput: { network: "solana", timeframe: "hour", candles: [[1765785600, 140.1, 141.5, 139.8, 141.2, 520000]] }
  },
  "/api/v1/hn/search": {
    name: "Hacker News Live Search & Threads",
    description: "Search Hacker News stories, Ask HN threads, and comments in real time with points, author, timestamps, and direct item URLs.",
    category: "tools/search",
    tags: ["hackernews", "search", "news", "ai-agents", "x402"],
    amountAtomic: "1500",
    priceUsd: 0.0015,
    queryParams: { query: "x402", limit: "15" },
    exampleOutput: { query: "x402", count: 15, hits: [{ id: "123", title: "...", points: 42 }] }
  },
  "/api/v1/web/search": {
    name: "Live Web Search JSON API",
    description: "Real-time web search returning ranked titles, URLs, and snippets as clean structured JSON for AI agents.",
    category: "tools/search",
    tags: ["search", "web-search", "research", "ai-agents", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { query: "solana x402 api", limit: "10" },
    exampleOutput: { query: "solana x402 api", count: 10, results: [{ title: "...", url: "https://...", snippet: "..." }] }
  },
  "/api/v1/web/markdown": {
    name: "URL to Clean Markdown + Prompt Injection Check",
    description: "Fetch any HTTPS webpage and convert it into clean LLM-ready markdown with metadata and prompt-injection risk scan.",
    category: "tools/search",
    tags: ["markdown", "scraper", "prompt-injection", "ai-agents", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { url: "https://driftwork-x402.escapism-multiply.workers.dev/" },
    exampleOutput: { url: "https://...", title: "...", markdown: "# ...", injection_warnings: [] }
  },
  "/api/v1/domain/intel": {
    name: "Domain DNS, RDAP & Tech Stack Intel",
    description: "Inspect any domain: live DNS A/AAAA/MX/TXT records via Cloudflare DoH, RDAP registration & registrar, and detected web tech stack.",
    category: "data",
    tags: ["dns", "rdap", "whois", "domain", "tech-stack", "x402"],
    amountAtomic: "2000",
    priceUsd: 0.002,
    queryParams: { domain: "solana.com" },
    exampleOutput: { domain: "solana.com", dns: { a: ["..."], mx: ["..."] }, registrar: "...", created_at: "..." }
  },
  "/api/v1/youtube/transcript": {
    name: "YouTube Video Metadata & Transcript Extractor",
    description: "Fetch YouTube video title, author, channel, and full timed captions/transcript text as clean JSON.",
    category: "tools/search",
    tags: ["youtube", "transcript", "captions", "video", "ai-agents", "x402"],
    amountAtomic: "3000",
    priceUsd: 0.003,
    queryParams: { url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
    exampleOutput: { video_id: "dQw4w9WgXcQ", title: "...", transcript_text: "..." }
  }
};

function b64EncodeJson(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function b64DecodeJson(str) {
  const bin = atob(str);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return JSON.parse(new TextDecoder().decode(bytes));
}

function jsonResp(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS, ...extraHeaders }
  });
}

function buildRequirements(pathname, baseUrl, route) {
  const fullUrl = `${baseUrl}${pathname}`;
  const queryProps = {};
  const requiredParams = [];
  for (const [k, v] of Object.entries(route.queryParams || {})) {
    queryProps[k] = { type: "string", description: `Example: ${v}` };
    requiredParams.push(k);
  }
  const accepts = [
    {
      scheme: "exact",
      network: "eip155:8453",
      amount: route.amountAtomic,
      maxAmountRequired: route.amountAtomic,
      asset: BASE_USDC,
      payTo: EVM_PAY_TO,
      maxTimeoutSeconds: 300,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      extra: { name: "USD Coin", version: "2", displayAmount: String(route.priceUsd), displayCurrency: "USD", chainName: "Base", assetSymbol: "USDC" }
    },
    {
      scheme: "exact",
      network: "eip155:42161",
      amount: route.amountAtomic,
      maxAmountRequired: route.amountAtomic,
      asset: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      payTo: EVM_PAY_TO,
      maxTimeoutSeconds: 300,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      extra: { name: "USD Coin", version: "2", displayAmount: String(route.priceUsd), displayCurrency: "USD", chainName: "Arbitrum", assetSymbol: "USDC" }
    },
    {
      scheme: "exact",
      network: "eip155:137",
      amount: route.amountAtomic,
      maxAmountRequired: route.amountAtomic,
      asset: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      payTo: EVM_PAY_TO,
      maxTimeoutSeconds: 300,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      extra: { name: "USD Coin", version: "2", displayAmount: String(route.priceUsd), displayCurrency: "USD", chainName: "Polygon", assetSymbol: "USDC" }
    },
    {
      scheme: "exact",
      network: "eip155:43114",
      amount: route.amountAtomic,
      maxAmountRequired: route.amountAtomic,
      asset: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
      payTo: EVM_PAY_TO,
      maxTimeoutSeconds: 300,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      extra: { name: "USD Coin", version: "2", displayAmount: String(route.priceUsd), displayCurrency: "USD", chainName: "Avalanche", assetSymbol: "USDC" }
    },
    {
      scheme: "exact",
      network: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",
      amount: route.amountAtomic,
      maxAmountRequired: route.amountAtomic,
      asset: SOL_USDC,
      payTo: SOL_PAY_TO,
      maxTimeoutSeconds: 300,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      extra: { feePayer: PAYAI_SOL_FEE_PAYER, displayAmount: String(route.priceUsd), displayCurrency: "USD", assetSymbol: "USDC" }
    }
  ];
  const v1Accepts = [
    {
      scheme: "exact",
      network: "base",
      asset: BASE_USDC,
      maxAmountRequired: route.amountAtomic,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      payTo: EVM_PAY_TO,
      maxTimeoutSeconds: 300,
      extra: { name: "USD Coin", version: "2" }
    },
    {
      scheme: "exact",
      network: "arbitrum",
      asset: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      maxAmountRequired: route.amountAtomic,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      payTo: EVM_PAY_TO,
      maxTimeoutSeconds: 300,
      extra: { name: "USD Coin", version: "2" }
    },
    {
      scheme: "exact",
      network: "polygon",
      asset: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      maxAmountRequired: route.amountAtomic,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      payTo: EVM_PAY_TO,
      maxTimeoutSeconds: 300,
      extra: { name: "USD Coin", version: "2" }
    },
    {
      scheme: "exact",
      network: "solana",
      asset: SOL_USDC,
      maxAmountRequired: route.amountAtomic,
      resource: fullUrl,
      description: route.description,
      mimeType: "application/json",
      payTo: SOL_PAY_TO,
      maxTimeoutSeconds: 300,
      extra: { feePayer: PAYAI_SOL_FEE_PAYER }
    }
  ];
  const v1 = { x402Version: 1, accepts: v1Accepts };
  const v2 = {
    x402Version: 2,
    error: "Payment required",
    price_usd: route.priceUsd,
    resource: {
      url: fullUrl,
      description: route.description,
      mimeType: "application/json",
      serviceName: "DriftWork Crypto & Solana Intel",
      tags: route.tags
    },
    accepts,
    extensions: {
      bazaar: {
        discoverable: true,
        category: route.category,
        tags: route.tags,
        info: {
          input: { type: "http", method: "GET", queryParams: route.queryParams },
          output: { type: "json", example: route.exampleOutput }
        },
        schema: {
          $schema: "https://json-schema.org/draft/2020-12/schema",
          type: "object",
          properties: {
            input: {
              type: "object",
              properties: {
                type: { type: "string", const: "http" },
                method: { type: "string", enum: ["GET"] },
                queryParams: { type: "object", properties: queryProps, required: requiredParams }
              },
              required: ["type", "method"]
            },
            output: { type: "object", properties: { type: { type: "string" }, example: { type: "object" } }, required: ["type"] }
          },
          required: ["input"]
        }
      }
    }
  };
  return { v2, v1, accepts, v1Accepts };
}

function buildOpenApi(baseUrl) {
  const paths = {};
  for (const [path, r] of Object.entries(ROUTES)) {
    const parameters = Object.entries(r.queryParams || {}).map(([name, ex]) => ({
      name, in: "query", required: false, schema: { type: "string", example: ex }
    }));
    paths[path] = {
      get: {
        summary: r.name,
        description: r.description,
        "x-payment-info": { protocols: ["x402"], pricingMode: "fixed", price: String(r.priceUsd), currency: "USDC", networks: ["eip155:8453", "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp"] },
        parameters,
        responses: {
          "200": { description: "Successful paid response", content: { "application/json": { schema: { type: "object" } } } },
          "402": { description: `Payment required ($${r.priceUsd} USDC via x402 on Base or Solana)` }
        }
      }
    };
  }
  return {
    openapi: "3.1.0",
    info: {
      title: "DriftWork x402 Crypto, Solana & Web Intel API",
      version: "2.2.0",
      description: "Pay-per-call x402 v2 & direct-USDC API powered by CoinGecko Analyst Pro, RugCheck, GoPlus, and Solana RPC.",
      contact: { name: "DriftWork", email: "escapism.multiply@gmail.com", url: "https://github.com/driftwork-dev" }
    },
    servers: [{ url: baseUrl }],
    paths
  };
}

function buildHtmlLanding(baseUrl) {
  const rows = Object.entries(ROUTES).map(([p, r]) => {
    const q = new URLSearchParams(r.queryParams || {}).toString();
    const exUrl = q ? `${baseUrl}${p}?${q}` : `${baseUrl}${p}`;
    return `<tr><td><code>${p}</code></td><td>${r.name}</td><td><b>$${r.priceUsd} USDC</b></td><td><a href="${exUrl}" target="_blank">402 Probe</a></td></tr>`;
  }).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DriftWork x402 API Gateway</title>
<style>body{font-family:system-ui,-apple-system,sans-serif;background:#0b0f17;color:#e6edf3;max-width:960px;margin:0 auto;padding:28px;line-height:1.5}a{color:#58a6ff}code{background:#161b22;padding:2px 6px;border-radius:4px;font-size:13px}table{width:100%;border-collapse:collapse;margin:18px 0;background:#111622;border-radius:8px;overflow:hidden}th,td{padding:11px 14px;border-bottom:1px solid #21262d;text-align:left}th{background:#161b22;color:#8b949e;font-size:12px;text-transform:uppercase}.badge{display:inline-block;background:#1f6feb33;color:#58a6ff;padding:3px 10px;border-radius:99px;font-size:12px;margin-right:6px}.card{background:#111622;border:1px solid #21262d;border-radius:10px;padding:18px;margin:16px 0}</style></head>
<body>
<h1>DriftWork x402 Crypto, Solana & Web Intel API</h1>
<p><span class="badge">x402 v2</span><span class="badge">Base USDC</span><span class="badge">Solana USDC</span><span class="badge">CoinGecko Analyst Pro</span></p>
<p>Permissionless pay-per-request HTTP API for AI agents, trading bots, and developers. No API keys, no subscriptions — pay per call via <code>PAYMENT-SIGNATURE</code> (or <code>X-PAYMENT</code>).</p>
<div class="card"><b>MCP Directory &amp; Inspector:</b> <a href="https://glama.ai/mcp/connectors/io.github.driftwork-dev/x402-solana-intel">Glama MCP Connector (<code>https://driftwork-x402.escapism-multiply.workers.dev/mcp</code>)</a> &bull; <a href="https://www.x402scan.com/server/4bbd61de-f349-4396-af4d-e3762dee4181">x402scan</a><br>
<b>Discovery & Machine Specs:</b> <a href="/openapi.json">/openapi.json</a> &bull; <a href="/.well-known/x402">/.well-known/x402</a> &bull; <a href="/.well-known/agent-card.json">/.well-known/agent-card.json</a><br>
<b>Telegram Ecosystem:</b> <a href="https://t.me/DriftGuardRadarBot">@DriftGuardRadarBot</a> &bull; <a href="https://t.me/ChannelLeadRadarBot">@ChannelLeadRadarBot</a> &bull; <a href="https://driftwork-dev.github.io/driftguard-radar/">DriftGuard Web App</a></div>
<div class="card">
  <h3>Option 1: Pay-per-call via x402 (Base &amp; Solana USDC)</h3>
  <p>Standard x402 v1 &amp; v2 headers supported on all ${Object.keys(ROUTES).length} endpoints.</p>
  <h3>Option 2: Prepaid API Key (Human &amp; Bot Friendly — No x402 Client Needed)</h3>
  <p>Send <b>$5 USDC</b> (2,000 calls) or <b>$19 USDC</b> (15,000 calls) on <b>Base</b> (<code>${EVM_PAY_TO}</code>) or <b>Solana</b> (<code>${SOL_PAY_TO}</code>), then activate instantly:</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
    <select id="ch" style="padding:8px;background:#0b0f17;color:#e6edf3;border:1px solid #30363d;border-radius:6px"><option value="base">Base USDC</option><option value="solana">Solana USDC</option></select>
    <input id="tx" placeholder="Paste tx hash / signature (0x... or Solana sig)" style="flex:1;min-width:260px;padding:8px;background:#0b0f17;color:#e6edf3;border:1px solid #30363d;border-radius:6px">
    <button onclick="activateKey()" style="padding:8px 16px;background:#238636;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600">Activate API Key</button>
  </div>
  <pre id="actOut" style="display:none;background:#0b0f17;padding:10px;border-radius:6px;margin-top:10px;overflow:auto"></pre>
  <script>
  async function activateKey(){
    const out = document.getElementById('actOut');
    out.style.display='block'; out.textContent='Verifying on-chain USDC transfer...';
    const r = await fetch('/api/v1/activate', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({chain:document.getElementById('ch').value, txHash:document.getElementById('tx').value.trim()})});
    out.textContent = JSON.stringify(await r.json(), null, 2);
  }
  </script>
</div>
<table><thead><tr><th>Endpoint</th><th>Capability</th><th>Price</th><th>Test</th></tr></thead><tbody>${rows}</tbody></table>
</body></html>`;
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, { headers: { "User-Agent": "DriftWork-x402/2.1", ...headers } });
  if (!res.ok) throw new Error(`Upstream ${res.status} from ${url}`);
  return res.json();
}

async function handleSolanaTokenRisk(url, env) {
  const mint = (url.searchParams.get("mint") || "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263").trim();
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint)) throw new Error("Invalid Solana mint address");
  const cgHeaders = env.COINGECKO_PRO_KEY ? { "x-cg-pro-api-key": env.COINGECKO_PRO_KEY } : {};
  const cgBase = env.COINGECKO_PRO_KEY ? "https://pro-api.coingecko.com/api/v3/onchain" : "https://api.geckoterminal.com/api/v2";
  const [cgRes, rcRes, dsRes] = await Promise.allSettled([
    fetchJson(`${cgBase}/networks/solana/tokens/${mint}?include=top_pools`, cgHeaders),
    fetchJson(`https://api.rugcheck.xyz/v1/tokens/${mint}/report`),
    fetchJson(`https://api.dexscreener.com/latest/dex/tokens/${mint}`)
  ]);
  const cg = cgRes.status === "fulfilled" ? cgRes.value : null;
  const rc = rcRes.status === "fulfilled" ? rcRes.value : null;
  const ds = dsRes.status === "fulfilled" ? dsRes.value : null;
  const attrs = cg?.data?.attributes || {};
  const dsPairs = Array.isArray(ds?.pairs) ? ds.pairs.filter(p => p.chainId === "solana") : [];
  const topPair = dsPairs[0] || {};
  const top10Pct = Array.isArray(rc?.topHolders) ? Number(rc.topHolders.slice(0, 10).reduce((s, h) => s + (h.pct || 0), 0).toFixed(2)) : null;
  const risks = Array.isArray(rc?.risks) ? rc.risks.map(r => ({ name: r.name, level: r.level, description: r.description })) : [];
  const mintAuth = rc ? Boolean(rc.mintAuthority) : null;
  const freezeAuth = rc ? Boolean(rc.freezeAuthority) : null;
  const liqUsd = Number(attrs.total_reserve_in_usd || topPair?.liquidity?.usd || 0);
  let score = 0;
  if (mintAuth) score += 35;
  if (freezeAuth) score += 25;
  if (top10Pct !== null && top10Pct > 50) score += 20;
  if (liqUsd < 10000) score += 25;
  else if (liqUsd < 50000) score += 10;
  for (const r of risks) { if (r.level === "danger") score += 20; else if (r.level === "warn") score += 8; }
  score = Math.min(100, score);
  return {
    mint,
    symbol: attrs.symbol || topPair?.baseToken?.symbol || rc?.tokenMeta?.symbol || null,
    name: attrs.name || topPair?.baseToken?.name || rc?.tokenMeta?.name || null,
    price_usd: Number(attrs.price_usd || topPair?.priceUsd || 0),
    fdv_usd: Number(attrs.fdv_usd || topPair?.fdv || 0),
    liquidity_usd: liqUsd,
    volume_24h_usd: Number(attrs.volume_usd?.h24 || topPair?.volume?.h24 || 0),
    mint_authority_active: mintAuth,
    freeze_authority_active: freezeAuth,
    top10_holders_pct: top10Pct,
    rugcheck_risks: risks,
    risk_score: score,
    verdict: score >= 55 ? "HIGH_RISK" : score >= 25 ? "MEDIUM_RISK" : "LOW_RISK",
    timestamp: new Date().toISOString()
  };
}

async function handleSolanaPools(url, env, mode) {
  const limit = Math.min(20, Math.max(1, Number(url.searchParams.get("limit") || 15)));
  const cgHeaders = env.COINGECKO_PRO_KEY ? { "x-cg-pro-api-key": env.COINGECKO_PRO_KEY } : {};
  const cgBase = env.COINGECKO_PRO_KEY ? "https://pro-api.coingecko.com/api/v3/onchain" : "https://api.geckoterminal.com/api/v2";
  const ep = mode === "new" ? "new_pools" : "trending_pools";
  const data = await fetchJson(`${cgBase}/networks/solana/${ep}`, cgHeaders);
  const pools = (data?.data || []).slice(0, limit).map(p => ({
    address: p.attributes?.address,
    name: p.attributes?.name,
    dex: p.relationships?.dex?.data?.id || null,
    base_token_price_usd: p.attributes?.base_token_price_usd,
    fdv_usd: p.attributes?.fdv_usd,
    reserve_in_usd: p.attributes?.reserve_in_usd,
    volume_24h_usd: p.attributes?.volume_usd?.h24,
    price_change_1h_pct: p.attributes?.price_change_percentage?.h1,
    price_change_24h_pct: p.attributes?.price_change_percentage?.h24,
    pool_created_at: p.attributes?.pool_created_at
  }));
  return { network: "solana", mode, count: pools.length, pools, timestamp: new Date().toISOString() };
}

async function handleWalletAudit(url, env) {
  const address = (url.searchParams.get("address") || "5Q544fKrFoe6tsEbD7S8EmxGTJYAKtTVhAW5Q5pge4j1").trim();
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)) throw new Error("Invalid Solana wallet address");
  const rpcUrl = "https://solana-rpc.publicnode.com";
  const rpc = async (method, params) => {
    const r = await fetch(rpcUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) });
    const j = await r.json();
    if (j.error) throw new Error(j.error.message || "RPC error");
    return j.result;
  };
  const [balRes, tok1Res, tok22Res] = await Promise.all([
    rpc("getBalance", [address]),
    rpc("getTokenAccountsByOwner", [address, { programId: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" }, { encoding: "jsonParsed" }]),
    rpc("getTokenAccountsByOwner", [address, { programId: "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb" }, { encoding: "jsonParsed" }])
  ]);
  const solBalance = (balRes?.value || 0) / 1e9;
  const parseAccs = (res, prog) => (res?.value || []).map(v => {
    const info = v.account?.data?.parsed?.info || {};
    return { mint: info.mint, ui_amount: info.tokenAmount?.uiAmount || 0, program: prog };
  }).filter(x => x.ui_amount > 0);
  const holdings = [...parseAccs(tok1Res, "spl-token"), ...parseAccs(tok22Res, "token-2022")].slice(0, 30);
  const cgHeaders = env.COINGECKO_PRO_KEY ? { "x-cg-pro-api-key": env.COINGECKO_PRO_KEY } : {};
  const cgBase = env.COINGECKO_PRO_KEY ? "https://pro-api.coingecko.com/api/v3" : "https://api.coingecko.com/api/v3";
  let solPriceUsd = null;
  try {
    const sp = await fetchJson(`${cgBase}/simple/price?ids=solana&vs_currencies=usd`, cgHeaders);
    solPriceUsd = sp?.solana?.usd ?? null;
  } catch {}
  return { address, sol_balance: solBalance, sol_value_usd: solPriceUsd ? Number((solBalance * solPriceUsd).toFixed(2)) : null, non_zero_token_accounts: holdings.length, holdings, timestamp: new Date().toISOString() };
}

async function handleCryptoPrice(url, env) {
  const ids = (url.searchParams.get("ids") || "solana,bitcoin,ethereum").split(",").map(s => s.trim()).filter(Boolean).slice(0, 25).join(",");
  const cgHeaders = env.COINGECKO_PRO_KEY ? { "x-cg-pro-api-key": env.COINGECKO_PRO_KEY } : {};
  const cgBase = env.COINGECKO_PRO_KEY ? "https://pro-api.coingecko.com/api/v3" : "https://api.coingecko.com/api/v3";
  const prices = await fetchJson(`${cgBase}/simple/price?ids=${encodeURIComponent(ids)}&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true`, cgHeaders);
  return { prices, timestamp: new Date().toISOString() };
}

async function handleWeb3Leads(url) {
  const limit = Math.min(30, Math.max(1, Number(url.searchParams.get("limit") || 20)));
  const data = await fetchJson("https://superteam.fun/api/listings/?take=50");
  const open = (Array.isArray(data) ? data : []).filter(x => x.status === "OPEN" && !x.isWinnersAnnounced).slice(0, limit).map(x => ({
    title: x.title, type: x.type, reward_usd: x.rewardAmount, token: x.token, deadline: x.deadline, url: `https://superteam.fun/earn/listing/${x.slug}/`
  }));
  return { count: open.length, opportunities: open, timestamp: new Date().toISOString() };
}

async function handleEvmTokenRisk(url) {
  const address = (url.searchParams.get("address") || "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913").trim().toLowerCase();
  const chainName = (url.searchParams.get("chain") || "base").trim().toLowerCase();
  if (!/^0x[0-9a-f]{40}$/.test(address)) throw new Error("Invalid EVM token address");
  const chainMap = { eth: "1", ethereum: "1", bsc: "56", polygon: "137", arbitrum: "42161", base: "8453", optimism: "10", avalanche: "43114" };
  const chainId = chainMap[chainName] || ( /^\d+$/.test(chainName) ? chainName : "8453" );
  const [gpRes, dsRes] = await Promise.allSettled([
    fetchJson(`https://api.gopluslabs.io/api/v1/token_security/${chainId}?contract_addresses=${address}`),
    fetchJson(`https://api.dexscreener.com/latest/dex/tokens/${address}`)
  ]);
  const gp = gpRes.status === "fulfilled" ? gpRes.value?.result?.[address] || null : null;
  const dsPairs = dsRes.status === "fulfilled" && Array.isArray(dsRes.value?.pairs) ? dsRes.value.pairs : [];
  const topPair = dsPairs[0] || {};
  let score = 0;
  const flags = [];
  if (gp) {
    if (gp.is_honeypot === "1") { score += 60; flags.push("honeypot"); }
    if (gp.cannot_sell_all === "1") { score += 30; flags.push("cannot_sell_all"); }
    if (gp.is_mintable === "1") { score += 15; flags.push("mintable"); }
    if (gp.is_proxy === "1") { score += 10; flags.push("upgradeable_proxy"); }
    if (gp.owner_change_balance === "1") { score += 30; flags.push("owner_can_change_balance"); }
    if (Number(gp.sell_tax || 0) > 0.1) { score += 20; flags.push("high_sell_tax"); }
  }
  score = Math.min(100, score);
  return {
    chain: chainName,
    chain_id: chainId,
    address,
    symbol: gp?.token_symbol || topPair?.baseToken?.symbol || null,
    name: gp?.token_name || topPair?.baseToken?.name || null,
    price_usd: topPair?.priceUsd ? Number(topPair.priceUsd) : null,
    liquidity_usd: topPair?.liquidity?.usd || null,
    is_open_source: gp ? gp.is_open_source === "1" : null,
    is_honeypot: gp ? gp.is_honeypot === "1" : null,
    buy_tax: gp?.buy_tax ?? null,
    sell_tax: gp?.sell_tax ?? null,
    holder_count: gp?.holder_count ? Number(gp.holder_count) : null,
    flags,
    risk_score: score,
    verdict: score >= 50 ? "HIGH_RISK" : score >= 20 ? "MEDIUM_RISK" : "LOW_RISK",
    timestamp: new Date().toISOString()
  };
}

async function handleWebExtract(url) {
  const targetStr = (url.searchParams.get("url") || "").trim();
  let target;
  try { target = new URL(targetStr); } catch { throw new Error("Invalid target url"); }
  if (target.protocol !== "https:") throw new Error("Only https:// URLs are supported");
  const h = target.hostname.toLowerCase();
  if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || /^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) {
    throw new Error("Private/loopback hosts not allowed");
  }
  const resp = await fetch(target.toString(), { headers: { "User-Agent": "DriftWork-Extractor/1.0", "Accept": "text/html,application/xhtml+xml,text/plain" } });
  if (!resp.ok) throw new Error(`Target returned HTTP ${resp.status}`);
  const html = (await resp.text()).slice(0, 250000);
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").replace(/\s+/g, " ").trim();
  const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1] || "").trim();
  const cleanText = html
    .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 12000);
  const links = [...new Set([...html.matchAll(/href=["'](https?:\/\/[^"'\s>]+)["']/gi)].map(m => m[1]))].slice(0, 25);
  return { url: target.toString(), status: resp.status, title, description: desc, text_length: cleanText.length, text: cleanText, outbound_links: links, timestamp: new Date().toISOString() };
}

async function handleGithubRepoIntel(url) {
  const repo = (url.searchParams.get("repo") || "solana-labs/solana").trim();
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) throw new Error("Invalid repo slug (expected owner/name)");
  const [repoData, relData] = await Promise.allSettled([
    fetchJson(`https://api.github.com/repos/${repo}`),
    fetchJson(`https://api.github.com/repos/${repo}/releases/latest`)
  ]);
  if (repoData.status !== "fulfilled") throw new Error(repoData.reason?.message || "GitHub repo not found");
  const r = repoData.value;
  const rel = relData.status === "fulfilled" ? relData.value : null;
  return {
    repo: r.full_name,
    description: r.description,
    stars: r.stargazers_count,
    forks: r.forks_count,
    open_issues: r.open_issues_count,
    language: r.language,
    license: r.license?.spdx_id || null,
    default_branch: r.default_branch,
    pushed_at: r.pushed_at,
    latest_release: rel ? { tag: rel.tag_name, published_at: rel.published_at } : null,
    timestamp: new Date().toISOString()
  };
}

async function verifyAndSettle(paymentHeaderValue, acceptsV2, acceptsV1) {
  let paymentPayload;
  try { paymentPayload = b64DecodeJson(paymentHeaderValue); }
  catch { return { ok: false, status: 400, reason: "Malformed PAYMENT-SIGNATURE / X-PAYMENT base64 JSON" }; }

  const version = paymentPayload?.x402Version || (paymentPayload?.accepted ? 2 : 1);
  const reqNetwork = paymentPayload?.accepted?.network || paymentPayload?.network;
  const pool = version === 1 ? acceptsV1 : acceptsV2;
  const matched = pool.find(a => a.network === reqNetwork)
    || (version === 1 && typeof reqNetwork === "string" && reqNetwork.startsWith("solana") ? acceptsV1[1] : null)
    || (version === 2 && typeof reqNetwork === "string" && reqNetwork.startsWith("solana") ? acceptsV2[1] : null)
    || pool[0];

  const verifyResp = await fetch(`${PAYAI_FACILITATOR}/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ x402Version: version, paymentPayload, paymentRequirements: matched })
  });
  const verifyData = await verifyResp.json().catch(() => ({}));
  if (!verifyResp.ok || !verifyData.isValid) {
    return { ok: false, status: 402, reason: verifyData.invalidReason || verifyData.error || "Payment verification failed" };
  }

  const settleResp = await fetch(`${PAYAI_FACILITATOR}/settle`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ x402Version: version, paymentPayload, paymentRequirements: matched })
  });
  const settleData = await settleResp.json().catch(() => ({}));
  if (!settleResp.ok || !settleData.success) {
    return { ok: false, status: 402, reason: settleData.errorReason || settleData.error || "Payment settlement failed" };
  }
  return { ok: true, settlement: settleData };
}


async function handleTelegramChannel(url) {
  const channel = (url.searchParams.get("channel") || "web3hiring").trim().replace(/^@/, "");
  if (!/^[A-Za-z0-9_]{3,64}$/.test(channel)) throw new Error("Invalid Telegram channel handle");
  const limit = Math.min(20, Math.max(1, Number(url.searchParams.get("limit") || 15)));
  const resp = await fetch(`https://t.me/s/${channel}`, { headers: { "User-Agent": "Mozilla/5.0 (compatible; DriftWork/1.0)" } });
  if (!resp.ok) throw new Error(`Telegram returned HTTP ${resp.status}`);
  const html = await resp.text();
  const blocks = [...html.matchAll(/<div class="tgme_widget_message_wrap[^>]*>([\s\S]*?)<div class="tgme_widget_message_footer/g)];
  const messages = [];
  for (const b of blocks.slice(-limit)) {
    const chunk = b[1];
    const id = chunk.match(/data-post="[^/]+\/(\d+)"/)?.[1] || null;
    const date = chunk.match(/<time[^>]+datetime="([^"]+)"/)?.[1] || null;
    const rawText = chunk.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] || "";
    const text = rawText.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
    const links = [...new Set([...rawText.matchAll(/href="(https?:\/\/[^"]+)"/gi)].map(m => m[1]))].slice(0, 10);
    if (text || links.length) messages.push({ id, date, text, links, url: id ? `https://t.me/${channel}/${id}` : null });
  }
  return { channel, count: messages.length, messages: messages.reverse(), timestamp: new Date().toISOString() };
}

async function handleCryptoOhlcv(url, env) {
  const network = (url.searchParams.get("network") || "solana").trim().toLowerCase();
  const pool = (url.searchParams.get("pool") || "58oQChx4yWmvKdwLLZzBi4ChoCc2fqCUWBkwMihLYQo2").trim();
  const tf = (url.searchParams.get("timeframe") || "hour").trim().toLowerCase();
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") || 24)));
  if (!["minute", "hour", "day"].includes(tf)) throw new Error("timeframe must be minute, hour, or day");
  if (!/^[A-Za-z0-9_-]{2,32}$/.test(network)) throw new Error("Invalid network");
  if (!/^[A-Za-z0-9x]{20,64}$/.test(pool)) throw new Error("Invalid pool address");
  const cgHeaders = env.COINGECKO_PRO_KEY ? { "x-cg-pro-api-key": env.COINGECKO_PRO_KEY } : {};
  const cgBase = env.COINGECKO_PRO_KEY ? "https://pro-api.coingecko.com/api/v3/onchain" : "https://api.geckoterminal.com/api/v2";
  const data = await fetchJson(`${cgBase}/networks/${network}/pools/${pool}/ohlcv/${tf}?limit=${limit}`, cgHeaders);
  const candles = data?.data?.attributes?.ohlcv_list || [];
  return { network, pool, timeframe: tf, count: candles.length, candles, timestamp: new Date().toISOString() };
}

async function handleHnSearch(url) {
  const query = (url.searchParams.get("query") || "x402").trim();
  const limit = Math.min(30, Math.max(1, Number(url.searchParams.get("limit") || 15)));
  const data = await fetchJson(`https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(query)}&hitsPerPage=${limit}`);
  const hits = (data?.hits || []).map(h => ({
    id: h.objectID,
    title: h.title || h.story_title || null,
    url: h.url || h.story_url || `https://news.ycombinator.com/item?id=${h.objectID}`,
    hn_url: `https://news.ycombinator.com/item?id=${h.objectID}`,
    author: h.author,
    points: h.points ?? null,
    num_comments: h.num_comments ?? null,
    created_at: h.created_at
  }));
  return { query, count: hits.length, hits, timestamp: new Date().toISOString() };
}

async function verifyDirectUsdcTransfer(chain, txHash) {
  if (chain === "base") {
    if (!/^0x[0-9a-fA-F]{64}$/.test(txHash)) throw new Error("Invalid Base txHash");
    const r = await fetch("https://base-rpc.publicnode.com", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getTransactionReceipt", params: [txHash] })
    });
    const receipt = (await r.json())?.result;
    if (!receipt || receipt.status !== "0x1") throw new Error("Base transaction not found or failed");
    const transferTopic = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
    const expectedTo = "0x" + "0".repeat(24) + EVM_PAY_TO.slice(2).toLowerCase();
    let totalAtomic = 0n;
    for (const log of receipt.logs || []) {
      if ((log.address || "").toLowerCase() === BASE_USDC.toLowerCase() && log.topics?.[0] === transferTopic && (log.topics?.[2] || "").toLowerCase() === expectedTo) {
        totalAtomic += BigInt(log.data || "0x0");
      }
    }
    return Number(totalAtomic) / 1e6;
  }
  if (chain === "solana") {
    if (!/^[1-9A-HJ-NP-Za-km-z]{60,100}$/.test(txHash)) throw new Error("Invalid Solana signature");
    const r = await fetch("https://solana-rpc.publicnode.com", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getTransaction", params: [txHash, { encoding: "jsonParsed", maxSupportedTransactionVersion: 0 }] })
    });
    const tx = (await r.json())?.result;
    if (!tx || tx.meta?.err) throw new Error("Solana transaction not found or failed");
    const pre = {};
    for (const t of tx.meta?.preTokenBalances || []) {
      if (t.owner === SOL_PAY_TO && t.mint === SOL_USDC) pre[t.accountIndex] = Number(t.uiTokenAmount?.uiAmount || 0);
    }
    let received = 0;
    for (const t of tx.meta?.postTokenBalances || []) {
      if (t.owner === SOL_PAY_TO && t.mint === SOL_USDC) {
        received += Math.max(0, Number(t.uiTokenAmount?.uiAmount || 0) - (pre[t.accountIndex] || 0));
      }
    }
    return received;
  }
  throw new Error("chain must be base or solana");
}

async function handleActivate(request, env) {
  if (!env.API_KEYS) return jsonResp({ error: "API_KEYS KV not configured" }, 500);
  let body;
  try { body = await request.json(); } catch { return jsonResp({ error: "Expected JSON body { chain, txHash }" }, 400); }
  const chain = String(body.chain || "").toLowerCase();
  const txHash = String(body.txHash || "").trim();
  const replayKey = `tx:${chain}:${txHash.toLowerCase()}`;
  const existing = await env.API_KEYS.get(replayKey);
  if (existing) return jsonResp({ error: "Transaction already redeemed" }, 409);

  let usd;
  try { usd = await verifyDirectUsdcTransfer(chain, txHash); }
  catch (e) { return jsonResp({ error: e.message }, 400); }

  if (usd < 4.9) {
    return jsonResp({ error: `Received $${usd.toFixed(4)} USDC; minimum is $5 USDC (2,000 calls) or $19 USDC (15,000 calls).` }, 402);
  }
  const credits = usd >= 18.9 ? 15000 : 2000;
  const rawBytes = new Uint8Array(24);
  crypto.getRandomValues(rawBytes);
  const apiKey = "dw_" + [...rawBytes].map(b => b.toString(16).padStart(2, "0")).join("");
  await env.API_KEYS.put(replayKey, apiKey);
  await env.API_KEYS.put(`key:${apiKey}`, JSON.stringify({ credits, total: credits, chain, txHash, usd, createdAt: new Date().toISOString() }));
  return jsonResp({ ok: true, apiKey, credits, tier: credits >= 15000 ? "pro_15k" : "starter_2k", header: `Authorization: Bearer ${apiKey}` });
}



async function handleWebSearch(url) {
  const query = (url.searchParams.get("query") || url.searchParams.get("q") || "").trim();
  if (!query) throw new Error("Missing query parameter");
  const limit = Math.min(15, Math.max(1, Number(url.searchParams.get("limit") || 10)));
  const resp = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" }
  });
  if (!resp.ok) throw new Error(`Search upstream HTTP ${resp.status}`);
  const html = await resp.text();
  const blocks = [...html.matchAll(/<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>)?/gi)];
  const results = [];
  for (const m of blocks) {
    let href = m[1].replace(/&amp;/g, "&");
    const uddg = href.match(/[?&]uddg=([^&]+)/);
    if (uddg) href = decodeURIComponent(uddg[1]);
    if (href.startsWith("//")) href = "https:" + href;
    const title = m[2].replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
    const snippet = (m[3] || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
    if (title && href.startsWith("http")) results.push({ title, url: href, snippet });
    if (results.length >= limit) break;
  }
  return { query, count: results.length, results, timestamp: new Date().toISOString() };
}

async function handleWebMarkdown(url) {
  const ext = await handleWebExtract(url);
  const rawResp = await fetch(ext.url, { headers: { "User-Agent": "DriftWork-Markdown/1.0" } });
  const rawHtml = (await rawResp.text()).slice(0, 250000);
  const md = rawHtml
    .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, "")
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n")
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n")
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n")
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "\n- $1")
    .replace(/<a[^>]+href=["'](https?:\/\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
    .replace(/<(p|div|br|tr)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, 14000);
  const injPatterns = [
    /ignore\s+(all\s+)?previous\s+instructions/i,
    /system\s+prompt\s*:/i,
    /you\s+are\s+now\s+in\s+developer\s+mode/i,
    /disregard\s+all\s+prior/i
  ];
  const warnings = injPatterns.filter(rx => rx.test(md)).map(rx => rx.source);
  return { url: ext.url, title: ext.title, description: ext.description, markdown: md, injection_risk: warnings.length > 0, injection_warnings: warnings, timestamp: new Date().toISOString() };
}

async function handleDomainIntel(url) {
  const domain = (url.searchParams.get("domain") || "").trim().toLowerCase().replace(/^https?:\/\//, "").split("/")[0];
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) throw new Error("Invalid domain name");
  const doh = async (type) => {
    const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${type}`, { headers: { "Accept": "application/dns-json" } });
    const j = await r.json().catch(() => ({}));
    return (j.Answer || []).map(a => a.data);
  };
  const [aRec, mxRec, txtRec, rdapRes, httpRes] = await Promise.allSettled([
    doh("A"), doh("MX"), doh("TXT"),
    fetchJson(`https://rdap.org/domain/${encodeURIComponent(domain)}`),
    fetch(`https://${domain}/`, { headers: { "User-Agent": "DriftWork-DomainIntel/1.0" }, redirect: "follow" })
  ]);
  const rdap = rdapRes.status === "fulfilled" ? rdapRes.value : null;
  const events = Array.isArray(rdap?.events) ? rdap.events : [];
  const created = events.find(e => e.eventAction === "registration")?.eventDate || null;
  const expires = events.find(e => e.eventAction === "expiration")?.eventDate || null;
  let serverHdr = null, tech = [];
  if (httpRes.status === "fulfilled") {
    serverHdr = httpRes.value.headers.get("server");
    const html = (await httpRes.value.text().catch(() => "")).slice(0, 80000);
    if (/next\/static|__NEXT_DATA__/i.test(html)) tech.push("Next.js");
    if (/wp-content|wp-includes/i.test(html)) tech.push("WordPress");
    if (/cdn\.shopify\.com/i.test(html)) tech.push("Shopify");
    if (/cloudflare/i.test(serverHdr || "")) tech.push("Cloudflare");
    if (/vercel/i.test(httpRes.value.headers.get("x-vercel-id") || serverHdr || "")) tech.push("Vercel");
  }
  return {
    domain,
    dns: { a: aRec.status === "fulfilled" ? aRec.value : [], mx: mxRec.status === "fulfilled" ? mxRec.value : [], txt: txtRec.status === "fulfilled" ? txtRec.value : [] },
    rdap: { status: rdap?.status || [], created_at: created, expires_at: expires },
    http: { server: serverHdr, detected_tech: tech },
    timestamp: new Date().toISOString()
  };
}

async function handleYoutubeTranscript(url) {
  const input = (url.searchParams.get("url") || url.searchParams.get("videoId") || "").trim();
  const idMatch = input.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/) || (input.match(/^[A-Za-z0-9_-]{11}$/) ? [null, input] : null);
  if (!idMatch) throw new Error("Invalid YouTube URL or 11-char videoId");
  const vid = idMatch[1];
  const watchResp = await fetch(`https://www.youtube.com/watch?v=${vid}`, { headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en-US,en;q=0.9" } });
  if (!watchResp.ok) throw new Error(`YouTube HTTP ${watchResp.status}`);
  const html = await watchResp.text();
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/ - YouTube$/, "").trim() || null;
  const tracksMatch = html.match(/"captionTracks":(\[[\s\S]*?\])/);
  let transcript = "";
  let language = null;
  if (tracksMatch) {
    const tracks = JSON.parse(tracksMatch[1]);
    const track = tracks.find(t => (t.languageCode || "").startsWith("en")) || tracks[0];
    if (track?.baseUrl) {
      language = track.languageCode || null;
      const xml = await (await fetch(track.baseUrl)).text();
      transcript = [...xml.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim()).join(" ");
    }
  }
  return { video_id: vid, title, language, has_captions: Boolean(transcript), transcript_text: transcript.slice(0, 20000), timestamp: new Date().toISOString() };
}

const MCP_TOOLS = [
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
  { name: "github_repo_intel", path: "/api/v1/github/repo-intel", description: "Get stars, forks, open issues, latest release, and activity for a GitHub repo.", inputSchema: { type: "object", properties: { repo: { type: "string", description: "owner/repo" } }, required: ["repo"] } },
  { name: "web3_leads", path: "/api/v1/leads/web3", description: "Fetch live open Web3 bounties and crypto developer opportunities.", inputSchema: { type: "object", properties: { limit: { type: "string" } } } },
  { name: "web_search", path: "/api/v1/web/search", description: "Search the live web and get ranked JSON results (titles, URLs, snippets).", inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "string" } }, required: ["query"] } },
  { name: "web_markdown", path: "/api/v1/web/markdown", description: "Convert any HTTPS URL to clean markdown with prompt-injection scan.", inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] } },
  { name: "domain_intel", path: "/api/v1/domain/intel", description: "Inspect DNS records, RDAP registration dates, and detected tech stack for a domain.", inputSchema: { type: "object", properties: { domain: { type: "string" } }, required: ["domain"] } },
  { name: "youtube_transcript", path: "/api/v1/youtube/transcript", description: "Extract title and full captions/transcript from a YouTube video.", inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] } }
];

async function dispatchPaidEndpoint(path, targetUrl, env) {
  if (path === "/api/v1/solana/token-risk") return handleSolanaTokenRisk(targetUrl, env);
  if (path === "/api/v1/solana/trending") return handleSolanaPools(targetUrl, env, "trending");
  if (path === "/api/v1/solana/new-pools") return handleSolanaPools(targetUrl, env, "new");
  if (path === "/api/v1/solana/wallet-audit") return handleWalletAudit(targetUrl, env);
  if (path === "/api/v1/crypto/price") return handleCryptoPrice(targetUrl, env);
  if (path === "/api/v1/leads/web3") return handleWeb3Leads(targetUrl);
  if (path === "/api/v1/evm/token-risk") return handleEvmTokenRisk(targetUrl);
  if (path === "/api/v1/web/extract") return handleWebExtract(targetUrl);
  if (path === "/api/v1/github/repo-intel") return handleGithubRepoIntel(targetUrl);
  if (path === "/api/v1/telegram/channel") return handleTelegramChannel(targetUrl);
  if (path === "/api/v1/crypto/ohlcv") return handleCryptoOhlcv(targetUrl, env);
  if (path === "/api/v1/hn/search") return handleHnSearch(targetUrl);
  if (path === "/api/v1/web/search") return handleWebSearch(targetUrl);
  if (path === "/api/v1/web/markdown") return handleWebMarkdown(targetUrl);
  if (path === "/api/v1/domain/intel") return handleDomainIntel(targetUrl);
  if (path === "/api/v1/youtube/transcript") return handleYoutubeTranscript(targetUrl);
  throw new Error("Unknown endpoint");
}

async function handleMcp(request, env, baseUrl) {
  if (request.method === "GET") {
    return jsonResp({ name: "driftwork-crypto-mcp", protocolVersion: "2024-11-05", transport: "streamable-http", endpoint: `${baseUrl}/mcp`, tools: MCP_TOOLS.length });
  }
  if (request.method !== "POST") return jsonResp({ error: "Method not allowed" }, 405);
  let msg;
  try { msg = await request.json(); } catch { return jsonResp({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400); }
  const { id, method, params } = msg;
  if (method === "notifications/initialized" || id === undefined) return new Response(null, { status: 202, headers: CORS_HEADERS });
  if (method === "initialize") {
    return jsonResp({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "driftwork-crypto-mcp", version: "1.2.0" } } });
  }
  if (method === "tools/list") {
    return jsonResp({ jsonrpc: "2.0", id, result: { tools: MCP_TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) } });
  }
  if (method === "tools/call") {
    const tool = MCP_TOOLS.find(t => t.name === params?.name);
    if (!tool) return jsonResp({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } });
    const authHeader = request.headers.get("Authorization") || "";
    const paymentSig = request.headers.get("PAYMENT-SIGNATURE") || request.headers.get("X-PAYMENT");
    let settled = null;
    if (authHeader.startsWith("Bearer dw_") && env.API_KEYS) {
      const apiKey = authHeader.slice(7).trim();
      const rawRec = await env.API_KEYS.get(`key:${apiKey}`);
      if (!rawRec) return jsonResp({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: "Invalid DRIFTWORK_API_KEY" }] } });
      const rec = JSON.parse(rawRec);
      if ((rec.credits || 0) <= 0) return jsonResp({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: `Credits exhausted. Top up at ${baseUrl}/` }] } });
      rec.credits -= 1;
      await env.API_KEYS.put(`key:${apiKey}`, JSON.stringify(rec));
    } else if (paymentSig) {
      const route = ROUTES[tool.path];
      const { accepts, v1Accepts } = buildRequirements(tool.path, baseUrl, route);
      settled = await verifyAndSettle(paymentSig, accepts, v1Accepts);
      if (!settled.ok) return jsonResp({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: `Payment failed: ${settled.reason}` }] } });
    } else {
      const route = ROUTES[tool.path];
      return jsonResp({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Payment required ($${route.priceUsd} USDC via x402 PAYMENT-SIGNATURE on Base/Solana, or get an instant $5 USDC API key for 2,000 calls at ${baseUrl}/).` }]
        }
      });
    }
    try {
      const qs = new URLSearchParams(Object.entries(params?.arguments || {}).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => [k, String(v)])).toString();
      const targetUrl = new URL(`${baseUrl}${tool.path}${qs ? `?${qs}` : ""}`);
      const data = await dispatchPaidEndpoint(tool.path, targetUrl, env);
      const extra = settled ? { "PAYMENT-RESPONSE": b64EncodeJson(settled.settlement) } : {};
      return jsonResp({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] } }, 200, extra);
    } catch (e) {
      return jsonResp({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: e.message || "Tool execution failed" }] } });
    }
  }
  return jsonResp({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
    const url = new URL(request.url);
    const baseUrl = `${url.protocol}//${url.host}`;
    const path = url.pathname;

    if (path === "/" || path === "/index.html") {
      const accept = request.headers.get("Accept") || "";
      if (accept.includes("text/html")) {
        return new Response(buildHtmlLanding(baseUrl), { status: 200, headers: { "Content-Type": "text/html; charset=utf-8", ...CORS_HEADERS } });
      }
      return jsonResp({
        service: "DriftWork x402 Solana, Crypto & Web Intelligence API",
        x402Version: 2,
        networks: ["eip155:8453", "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp"],
        payTo: { evm: EVM_PAY_TO, solana: SOL_PAY_TO },
        endpoints: Object.entries(ROUTES).map(([ep, r]) => ({ endpoint: `${baseUrl}${ep}`, price_usd: r.priceUsd, description: r.description })),
        docs: { openapi: `${baseUrl}/openapi.json`, x402: `${baseUrl}/.well-known/x402`, agent_card: `${baseUrl}/.well-known/agent-card.json` }
      });
    }

    if (path === "/favicon.ico" || path === "/favicon.svg") {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0b0f17"/><path d="M16 44L28 20l10 14 10-18" stroke="#58a6ff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      return new Response(svg, { status: 200, headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400", ...CORS_HEADERS } });
    }
    if (path === "/mcp") return handleMcp(request, env, baseUrl);
    if (path === "/api/v1/activate" && request.method === "POST") return handleActivate(request, env);
    if (path === "/health") return jsonResp({ ok: true, pro_coingecko: Boolean(env.COINGECKO_PRO_KEY), endpoints: Object.keys(ROUTES).length });
    if (path === "/openapi.json") return jsonResp(buildOpenApi(baseUrl));
    if (path === "/llms.txt") {
      const lines = [
        "# DriftWork x402 Crypto, Solana & Web Intelligence API",
        "",
        "> Pay-per-call HTTP API using x402 v2 (Base USDC eip155:8453 & Solana USDC). No API keys or subscriptions required.",
        "",
        "## Specs",
        `- OpenAPI 3.1: ${baseUrl}/openapi.json`,
        `- x402 Discovery: ${baseUrl}/.well-known/x402`,
        `- Agent Card: ${baseUrl}/.well-known/agent-card.json`,
        "",
        "## Paid Endpoints",
        ...Object.entries(ROUTES).map(([ep, r]) => `- GET ${baseUrl}${ep} ($${r.priceUsd} USDC): ${r.description}`)
      ];
      return new Response(lines.join("\n"), { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8", ...CORS_HEADERS } });
    }
    if (path === "/.well-known/x402" || path === "/.well-known/x402.json") {
      return jsonResp({ version: 2, x402Version: 2, name: "DriftWork Crypto, Solana & Web Intel API", description: "Pay-per-call CoinGecko Analyst Pro, Solana/EVM token risk, wallet audits, Telegram/HN search, and web extraction API over Base & Solana USDC.", facilitator: PAYAI_FACILITATOR, resources: Object.entries(ROUTES).map(([ep, r]) => ({ url: `${baseUrl}${ep}`, name: r.name, description: r.description, price_usd: r.priceUsd, networks: ["eip155:8453", "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp"] })) });
    }
    if (path === "/.well-known/agent-card.json") {
      return jsonResp({ name: "DriftWork Crypto & Solana Intel Agent", description: "Pay-per-request x402 v2 intelligence API for Solana/EVM token risk, DEX pools, wallet audits, web extraction, and GitHub repo intel.", url: baseUrl, capabilities: { x402: true, networks: ["base", "solana"] } });
    }
    if (path === "/.well-known/402index-verify.txt") return new Response("a839382379a653aa9b2c1a9f0fd6c7627f8c31fc2d39ed77b437cdbd907c92df", { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8", ...CORS_HEADERS } });

    const route = ROUTES[path];
    if (!route) return jsonResp({ error: "Not found", endpoints: Object.keys(ROUTES) }, 404);

    let settled = null;
    const authHeader = request.headers.get("Authorization") || "";
    if (authHeader.startsWith("Bearer dw_") && env.API_KEYS) {
      const apiKey = authHeader.slice(7).trim();
      const rawRec = await env.API_KEYS.get(`key:${apiKey}`);
      if (!rawRec) return jsonResp({ error: "Invalid API key" }, 401);
      const rec = JSON.parse(rawRec);
      if ((rec.credits || 0) <= 0) return jsonResp({ error: "API key credits exhausted" }, 402);
      rec.credits -= 1;
      await env.API_KEYS.put(`key:${apiKey}`, JSON.stringify(rec));
    } else {
      const { v2, v1, accepts, v1Accepts } = buildRequirements(path, baseUrl, route);
      const paymentSig = request.headers.get("PAYMENT-SIGNATURE") || request.headers.get("X-PAYMENT");
      if (!paymentSig) {
        return jsonResp(v2, 402, {
          "PAYMENT-REQUIRED": b64EncodeJson(v2),
          "X-PAYMENT-REQUIRED-V1": JSON.stringify(v1)
        });
      }
      settled = await verifyAndSettle(paymentSig, accepts, v1Accepts);
      if (!settled.ok) {
        return jsonResp({ ...v2, error: settled.reason }, settled.status, {
          "PAYMENT-REQUIRED": b64EncodeJson(v2),
          "X-PAYMENT-REQUIRED-V1": JSON.stringify(v1)
        });
      }
    }

    try {
      const effUrl = new URL(url.toString());
      if (request.method === "POST") {
        const body = await request.json().catch(() => null);
        if (body && typeof body === "object") {
          for (const [k, v] of Object.entries(body)) {
            if (v !== undefined && v !== null && !effUrl.searchParams.has(k)) effUrl.searchParams.set(k, String(v));
          }
        }
      }
      const data = await dispatchPaidEndpoint(path, effUrl, env);

      if (settled) {
        const receiptB64 = b64EncodeJson(settled.settlement);
        return jsonResp(data, 200, { "PAYMENT-RESPONSE": receiptB64, "X-PAYMENT-RESPONSE": receiptB64 });
      }
      return jsonResp(data, 200);
    } catch (e) {
      return jsonResp({ error: e.message || "Handler failed" }, 400);
    }
  }
};
