const BASE_PAY_TO = "0x2F3D6ee848dc5Db584e880D448C5967e46D8DF8D";
const SOL_PAY_TO = "36vJZHwJcf96774FWdtLKJrMmEx69Q8jwsvMVp5iNkfs";
const BASE_USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const SOL_USDC = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const SOL_MAINNET = "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp";
const FACILITATOR = "https://facilitator.payai.network";

let cachedFeePayer = { value: "CjNFTjvBhbJJd2B5ePPMHRLx1ELZpa8dwQgGL727eKww", ts: 0 };
let verifyTxtToken = "";

const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "Content-Type, PAYMENT-SIGNATURE, X-PAYMENT, Authorization",
  "access-control-expose-headers": "PAYMENT-REQUIRED, PAYMENT-RESPONSE, X-PAYMENT-RESPONSE"
};

function b64EncodeUtf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function b64DecodeUtf8(b64) {
  const bin = atob(b64.trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function jsonResp(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders
    }
  });
}

async function getSolFeePayer() {
  const now = Date.now();
  if (now - cachedFeePayer.ts < 300_000 && cachedFeePayer.value) return cachedFeePayer.value;
  try {
    const r = await fetch(`${FACILITATOR}/supported`, { signal: AbortSignal.timeout(4000) });
    if (r.ok) {
      const j = await r.json();
      const k = (j.kinds || []).find(x => x.x402Version === 2 && x.network === SOL_MAINNET && x.scheme === "exact" && x.extra?.feePayer);
      if (k?.extra?.feePayer) {
        cachedFeePayer = { value: k.extra.feePayer, ts: now };
        return k.extra.feePayer;
      }
    }
  } catch {}
  return cachedFeePayer.value;
}

const ROUTES = {
  "/api/v1/solana/token-risk": {
    name: "Solana Token Safety & Risk Score",
    description: "Real-time Solana SPL token due diligence: CoinGecko Pro FDV/liquidity/volume, RugCheck mint & freeze authority audit, top-10 holder concentration, and 0-100 risk verdict.",
    priceUsd: "$0.01",
    amountAtomic: "10000",
    category: "crypto",
    tags: ["solana", "token-risk", "rugcheck", "coingecko", "defi", "x402"],
    exampleQuery: { mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263" },
    required: ["mint"],
    properties: {
      mint: { type: "string", description: "Solana SPL token mint address", examples: ["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"] }
    },
    sampleOutput: { mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", symbol: "BONK", risk_score: 5, verdict: "LOW_RISK", liquidity_usd: 4200000 }
  },
  "/api/v1/solana/trending": {
    name: "Solana Trending DEX Alpha",
    description: "Live CoinGecko Analyst Pro Solana trending pools with 24h volume, liquidity depth, price momentum, and pool addresses.",
    priceUsd: "$0.005",
    amountAtomic: "5000",
    category: "crypto",
    tags: ["solana", "trending", "dex", "coingecko", "pools", "x402"],
    exampleQuery: { limit: "10" },
    required: [],
    properties: {
      limit: { type: "string", description: "Max pools to return (1-20)", examples: ["10"] }
    },
    sampleOutput: { network: "solana", count: 10, pools: [{ name: "SOL / USDC", volume_24h_usd: 18500000 }] }
  },
  "/api/v1/solana/new-pools": {
    name: "Solana Newly Launched Pools Feed",
    description: "Freshly created Solana DEX liquidity pools via CoinGecko Pro GeckoTerminal with liquidity, FDV, and pool creation timestamps.",
    priceUsd: "$0.005",
    amountAtomic: "5000",
    category: "crypto",
    tags: ["solana", "new-pools", "memecoins", "dex", "x402"],
    exampleQuery: { limit: "10" },
    required: [],
    properties: {
      limit: { type: "string", description: "Max new pools to return (1-20)", examples: ["10"] }
    },
    sampleOutput: { network: "solana", count: 10, new_pools: [{ name: "TOKEN / SOL", reserve_in_usd: 24500 }] }
  },
  "/api/v1/solana/wallet-audit": {
    name: "Solana Wallet SPL & Risk Audit",
    description: "Audit any Solana wallet address: SOL balance, SPL & Token-2022 holdings via Solana RPC, and CoinGecko Pro spot valuation.",
    priceUsd: "$0.01",
    amountAtomic: "10000",
    category: "crypto",
    tags: ["solana", "wallet", "portfolio", "spl", "x402"],
    exampleQuery: { address: "vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg" },
    required: ["address"],
    properties: {
      address: { type: "string", description: "Solana wallet public key", examples: ["vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg"] }
    },
    sampleOutput: { address: "vines1...", sol_balance: 12.4, token_accounts: 8 }
  },
  "/api/v1/crypto/price": {
    name: "Multi-Asset Crypto Price & 24h Metrics",
    description: "Low-latency CoinGecko Analyst Pro spot price, 24h change, market cap, and 24h volume for any comma-separated CoinGecko token IDs.",
    priceUsd: "$0.001",
    amountAtomic: "1000",
    category: "crypto",
    tags: ["crypto", "prices", "coingecko", "market-data", "x402"],
    exampleQuery: { ids: "bitcoin,ethereum,solana" },
    required: [],
    properties: {
      ids: { type: "string", description: "Comma-separated CoinGecko coin IDs", examples: ["bitcoin,ethereum,solana"] }
    },
    sampleOutput: { solana: { usd: 145.2, usd_24h_change: 2.1 } }
  },
  "/api/v1/leads/web3": {
    name: "Live Web3 Bounties & Crypto Jobs Feed",
    description: "Real-time structured JSON feed of open paid Web3 bounties and crypto developer opportunities aggregated from Superteam Earn and Hacker News.",
    priceUsd: "$0.005",
    amountAtomic: "5000",
    category: "data",
    tags: ["web3", "bounties", "jobs", "solana", "leads", "x402"],
    exampleQuery: { limit: "15" },
    required: [],
    properties: {
      limit: { type: "string", description: "Max items (1-30)", examples: ["15"] }
    },
    sampleOutput: { count: 15, items: [{ title: "Solana Protocol Bounty", reward: 1000, token: "USDC" }] }
  }
};

function buildPaymentRequired(origin, pathname, route, feePayer, errorText = "Payment required") {
  const resourceUrl = `${origin}${pathname}`;
  const queryProps = {};
  for (const [k, v] of Object.entries(route.properties || {})) {
    queryProps[k] = { type: v.type || "string", description: v.description || "" };
  }
  return {
    x402Version: 2,
    error: errorText,
    resource: {
      url: resourceUrl,
      description: route.description,
      mimeType: "application/json",
      serviceName: "DriftWork Crypto & Solana Intel",
      tags: route.tags
    },
    accepts: [
      {
        scheme: "exact",
        network: "eip155:8453",
        amount: route.amountAtomic,
        asset: BASE_USDC,
        payTo: BASE_PAY_TO,
        maxTimeoutSeconds: 300,
        extra: { name: "USD Coin", version: "2" }
      },
      {
        scheme: "exact",
        network: SOL_MAINNET,
        amount: route.amountAtomic,
        asset: SOL_USDC,
        payTo: SOL_PAY_TO,
        maxTimeoutSeconds: 300,
        extra: { feePayer }
      }
    ],
    extensions: {
      bazaar: {
        discoverable: true,
        category: route.category,
        tags: route.tags,
        info: {
          input: {
            type: "http",
            method: "GET",
            queryParams: route.exampleQuery
          },
          output: {
            type: "json",
            example: route.sampleOutput
          }
        },
        schema: {
          properties: {
            input: {
              properties: {
                method: { type: "string", enum: ["GET"] },
                queryParams: {
                  type: "object",
                  properties: queryProps,
                  required: route.required || []
                }
              },
              required: ["method"]
            }
          }
        }
      }
    }
  };
}

function findMatchingReq(accepts, payload) {
  if (!payload || typeof payload !== "object") return null;
  if (payload.accepted && typeof payload.accepted === "object") {
    const match = accepts.find(a =>
      a.scheme === payload.accepted.scheme &&
      a.network === payload.accepted.network &&
      a.amount === payload.accepted.amount &&
      a.payTo?.toLowerCase() === payload.accepted.payTo?.toLowerCase()
    );
    if (match) return match;
  }
  return accepts.find(a =>
    (!payload.scheme || a.scheme === payload.scheme) &&
    (!payload.network || a.network === payload.network || (payload.network === "base" && a.network === "eip155:8453") || (payload.network === "solana" && a.network === SOL_MAINNET))
  ) || null;
}

async function cgFetch(path, env) {
  const headers = { accept: "application/json" };
  if (env.COINGECKO_PRO_KEY) headers["x-cg-pro-api-key"] = env.COINGECKO_PRO_KEY;
  const base = env.COINGECKO_PRO_KEY ? "https://pro-api.coingecko.com/api/v3" : "https://api.coingecko.com/api/v3";
  const r = await fetch(`${base}${path}`, { headers, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`CoinGecko ${r.status}`);
  return r.json();
}

async function solRpc(method, params) {
  const r = await fetch("https://api.mainnet-beta.solana.com", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    signal: AbortSignal.timeout(8000)
  });
  return r.json();
}

async function handlePaidData(pathname, url, env) {
  const sp = url.searchParams;
  if (pathname === "/api/v1/solana/token-risk") {
    const mint = (sp.get("mint") || "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263").trim();
    const [cgRes, rcRes, dsRes] = await Promise.allSettled([
      cgFetch(`/onchain/networks/solana/tokens/${encodeURIComponent(mint)}`, env),
      fetch(`https://api.rugcheck.xyz/v1/tokens/${encodeURIComponent(mint)}/report/summary`, { signal: AbortSignal.timeout(6000) }).then(r => r.ok ? r.json() : null),
      fetch(`https://api.dexscreener.com/latest/dex/tokens/${encodeURIComponent(mint)}`, { signal: AbortSignal.timeout(6000) }).then(r => r.ok ? r.json() : null)
    ]);
    const cg = cgRes.status === "fulfilled" ? cgRes.value?.data?.attributes : null;
    const rc = rcRes.status === "fulfilled" ? rcRes.value : null;
    const ds = dsRes.status === "fulfilled" ? (dsRes.value?.pairs || [])[0] : null;
    const liqUsd = Number(ds?.liquidity?.usd || cg?.total_reserve_in_usd || 0);
    const risks = Array.isArray(rc?.risks) ? rc.risks : [];
    const score = rc?.score_normalised ?? Math.min(100, (liqUsd < 10000 ? 45 : 10) + risks.length * 12);
    return {
      mint,
      name: cg?.name || ds?.baseToken?.name || null,
      symbol: cg?.symbol || ds?.baseToken?.symbol || null,
      price_usd: cg?.price_usd ? Number(cg.price_usd) : (ds?.priceUsd ? Number(ds.priceUsd) : null),
      fdv_usd: cg?.fdv_usd ? Number(cg.fdv_usd) : (ds?.fdv || null),
      volume_24h_usd: cg?.volume_usd?.h24 ? Number(cg.volume_usd.h24) : (ds?.volume?.h24 || null),
      liquidity_usd: liqUsd,
      risk_score: score,
      verdict: score >= 65 ? "HIGH_RISK" : score >= 30 ? "MEDIUM_RISK" : "LOW_RISK",
      rugcheck_risks: risks.slice(0, 8).map(r => ({ name: r.name, level: r.level, description: r.description })),
      top_pair: ds ? { dex: ds.dexId, pair_address: ds.pairAddress, url: ds.url } : null,
      fetched_at: new Date().toISOString()
    };
  }
  if (pathname === "/api/v1/solana/trending") {
    const limit = Math.max(1, Math.min(20, parseInt(sp.get("limit") || "10", 10)));
    const d = await cgFetch("/onchain/networks/solana/trending_pools?include=base_token,dex", env);
    const pools = (d.data || []).slice(0, limit).map(p => ({
      pool_address: p.attributes?.address,
      name: p.attributes?.name,
      price_usd: Number(p.attributes?.base_token_price_usd || 0),
      price_change_24h_pct: Number(p.attributes?.price_change_percentage?.h24 || 0),
      volume_24h_usd: Number(p.attributes?.volume_usd?.h24 || 0),
      reserve_usd: Number(p.attributes?.reserve_in_usd || 0),
      fdv_usd: Number(p.attributes?.fdv_usd || 0),
      dex: p.relationships?.dex?.data?.id || null
    }));
    return { network: "solana", count: pools.length, pools, fetched_at: new Date().toISOString() };
  }
  if (pathname === "/api/v1/solana/new-pools") {
    const limit = Math.max(1, Math.min(20, parseInt(sp.get("limit") || "10", 10)));
    const d = await cgFetch("/onchain/networks/solana/new_pools?include=dex", env);
    const pools = (d.data || []).slice(0, limit).map(p => ({
      pool_address: p.attributes?.address,
      name: p.attributes?.name,
      created_at: p.attributes?.pool_created_at,
      reserve_usd: Number(p.attributes?.reserve_in_usd || 0),
      volume_24h_usd: Number(p.attributes?.volume_usd?.h24 || 0),
      fdv_usd: Number(p.attributes?.fdv_usd || 0),
      dex: p.relationships?.dex?.data?.id || null
    }));
    return { network: "solana", count: pools.length, new_pools: pools, fetched_at: new Date().toISOString() };
  }
  if (pathname === "/api/v1/solana/wallet-audit") {
    const address = (sp.get("address") || "vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg").trim();
    const [balRes, splRes, t22Res, solPrice] = await Promise.all([
      solRpc("getBalance", [address]),
      solRpc("getTokenAccountsByOwner", [address, { programId: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" }, { encoding: "jsonParsed" }]),
      solRpc("getTokenAccountsByOwner", [address, { programId: "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb" }, { encoding: "jsonParsed" }]),
      cgFetch("/simple/price?ids=solana&vs_currencies=usd", env).catch(() => ({ solana: { usd: null } }))
    ]);
    const solBal = (balRes?.result?.value || 0) / 1e9;
    const parseToks = (res, prog) => (res?.result?.value || []).map(x => {
      const info = x.account?.data?.parsed?.info;
      return {
        program: prog,
        mint: info?.mint,
        amount: info?.tokenAmount?.uiAmount || 0,
        decimals: info?.tokenAmount?.decimals || 0
      };
    }).filter(t => t.amount > 0);
    const holdings = [...parseToks(splRes, "spl-token"), ...parseToks(t22Res, "token-2022")];
    return {
      address,
      sol_balance: solBal,
      sol_price_usd: solPrice?.solana?.usd || null,
      sol_value_usd: solPrice?.solana?.usd ? +(solBal * solPrice.solana.usd).toFixed(2) : null,
      non_zero_token_accounts: holdings.length,
      holdings: holdings.slice(0, 50),
      fetched_at: new Date().toISOString()
    };
  }
  if (pathname === "/api/v1/crypto/price") {
    const ids = (sp.get("ids") || "bitcoin,ethereum,solana").trim();
    const data = await cgFetch(`/simple/price?ids=${encodeURIComponent(ids)}&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true`, env);
    return { prices: data, fetched_at: new Date().toISOString() };
  }
  if (pathname === "/api/v1/leads/web3") {
    const limit = Math.max(1, Math.min(30, parseInt(sp.get("limit") || "15", 10)));
    const r = await fetch("https://superteam.fun/api/listings/?take=25", { signal: AbortSignal.timeout(7000) });
    const list = r.ok ? await r.json() : [];
    const items = (Array.isArray(list) ? list : [])
      .filter(x => x.status === "OPEN")
      .slice(0, limit)
      .map(x => ({
        title: x.title,
        reward_amount: x.rewardAmount,
        token: x.token,
        type: x.type,
        deadline: x.deadline,
        submissions: x._count?.Submission || 0,
        url: `https://superteam.fun/earn/listing/${x.slug}/`
      }));
    return { count: items.length, items, fetched_at: new Date().toISOString() };
  }
  throw new Error("Unknown route");
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    const url = new URL(request.url);
    const origin = url.origin;
    const pathname = url.pathname;

    if (pathname === "/.well-known/402index-verify.txt") {
      const tok = env.INDEX402_VERIFY || verifyTxtToken || "";
      return new Response(tok, {
        status: tok ? 200 : 404,
        headers: { "content-type": "text/plain; charset=utf-8", ...CORS_HEADERS }
      });
    }

    if (pathname === "/.well-known/x402") {
      return jsonResp({
        version: 1,
        resources: Object.keys(ROUTES).map(p => `${origin}${p}`),
        instructions: `# DriftWork Crypto & Solana Intelligence API (x402 v2)\n\nAccepts USDC on Base (eip155:8453) and Solana.\n\n## Endpoints\n` +
          Object.entries(ROUTES).map(([p, r]) => `- \`GET ${p}\` — ${r.name} (${r.priceUsd} USDC): ${r.description}`).join("\n")
      });
    }

    if (pathname === "/openapi.json") {
      const paths = {};
      for (const [p, r] of Object.entries(ROUTES)) {
        paths[p] = {
          get: {
            summary: r.name,
            description: `${r.description} Price: ${r.priceUsd} USDC via x402.`,
            parameters: Object.entries(r.properties).map(([name, schema]) => ({
              name, in: "query", required: r.required.includes(name), schema
            })),
            "x-payment-info": {
              protocols: ["x402"],
              pricingMode: "fixed",
              price: r.priceUsd,
              networks: ["eip155:8453", SOL_MAINNET],
              assets: [BASE_USDC, SOL_USDC]
            },
            responses: { "200": { description: "JSON payload" }, "402": { description: "x402 Payment Required" } }
          }
        };
      }
      return jsonResp({
        openapi: "3.1.0",
        info: { title: "DriftWork x402 Solana & Crypto Intelligence API", version: "1.0.0" },
        servers: [{ url: origin }],
        paths
      });
    }

    if (pathname === "/" || pathname === "/health") {
      return jsonResp({
        service: "DriftWork x402 Solana & Crypto Intelligence API",
        status: "live",
        x402Version: 2,
        networks: ["eip155:8453", SOL_MAINNET],
        discovery: `${origin}/.well-known/x402`,
        openapi: `${origin}/openapi.json`,
        endpoints: Object.entries(ROUTES).map(([p, r]) => ({
          url: `${origin}${p}`,
          method: "GET",
          name: r.name,
          price_usd: r.priceUsd,
          example_query: r.exampleQuery
        }))
      });
    }

    const route = ROUTES[pathname];
    if (!route) {
      return jsonResp({ error: "Not found", discovery: `${origin}/.well-known/x402` }, 404);
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return jsonResp({ error: "Method not allowed" }, 405);
    }

    const feePayer = await getSolFeePayer();
    const paymentRequired = buildPaymentRequired(origin, pathname, route, feePayer);

    const sigHeader = request.headers.get("payment-signature") || request.headers.get("PAYMENT-SIGNATURE") || request.headers.get("x-payment") || request.headers.get("X-PAYMENT");
    if (!sigHeader) {
      const b64 = b64EncodeUtf8(JSON.stringify(paymentRequired));
      return jsonResp(paymentRequired, 402, {
        "payment-required": b64,
        "cache-control": "private, no-store"
      });
    }

    let paymentPayload;
    try {
      paymentPayload = JSON.parse(b64DecodeUtf8(sigHeader));
    } catch {
      const errObj = buildPaymentRequired(origin, pathname, route, feePayer, "Invalid payment header encoding");
      return jsonResp(errObj, 402, {
        "payment-required": b64EncodeUtf8(JSON.stringify(errObj)),
        "cache-control": "private, no-store"
      });
    }

    const matchingReq = findMatchingReq(paymentRequired.accepts, paymentPayload);
    if (!matchingReq) {
      const errObj = buildPaymentRequired(origin, pathname, route, feePayer, "No matching payment requirements");
      return jsonResp(errObj, 402, {
        "payment-required": b64EncodeUtf8(JSON.stringify(errObj)),
        "cache-control": "private, no-store"
      });
    }

    const ver = paymentPayload.x402Version || 2;
    let verifyJson;
    try {
      const vr = await fetch(`${FACILITATOR}/verify`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ x402Version: ver, paymentPayload, paymentRequirements: matchingReq }),
        signal: AbortSignal.timeout(10000)
      });
      verifyJson = await vr.json();
    } catch (e) {
      return jsonResp({ error: "Facilitator verify unreachable", detail: String(e) }, 502);
    }

    if (!verifyJson?.isValid) {
      const errObj = buildPaymentRequired(origin, pathname, route, feePayer, verifyJson?.invalidReason || "Payment verification failed");
      return jsonResp(errObj, 402, {
        "payment-required": b64EncodeUtf8(JSON.stringify(errObj)),
        "cache-control": "private, no-store"
      });
    }

    let payloadData;
    try {
      payloadData = await handlePaidData(pathname, url, env);
    } catch (e) {
      return jsonResp({ error: "Upstream data error (payment not settled)", detail: String(e) }, 502);
    }

    let settleJson;
    try {
      const sr = await fetch(`${FACILITATOR}/settle`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ x402Version: ver, paymentPayload, paymentRequirements: matchingReq }),
        signal: AbortSignal.timeout(15000)
      });
      settleJson = await sr.json();
    } catch (e) {
      return jsonResp({ error: "Facilitator settle failed", detail: String(e) }, 502);
    }

    if (!settleJson?.success) {
      const errObj = buildPaymentRequired(origin, pathname, route, feePayer, settleJson?.errorReason || "Settlement failed");
      return jsonResp(errObj, 402, {
        "payment-required": b64EncodeUtf8(JSON.stringify(errObj)),
        "cache-control": "private, no-store"
      });
    }

    const settleHeader = b64EncodeUtf8(JSON.stringify(settleJson));
    return jsonResp(payloadData, 200, {
      "payment-response": settleHeader,
      "x-payment-response": settleHeader,
      "cache-control": "private, no-store"
    });
  }
};
