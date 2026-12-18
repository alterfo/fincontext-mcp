'use strict';

const { httpsJson } = require('./billing');

const USDT_CONTRACT = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';
const CBR_URL = 'https://www.cbr-xml-daily.ru/daily_json.js';

function cryptoConfig(env = process.env) {
  return {
    address: env.CRYPTO_USDT_ADDRESS || '',
    tronGridBase: env.CRYPTO_TRONGRID_BASE || 'https://api.trongrid.io',
    usdtContract: env.CRYPTO_USDT_CONTRACT || USDT_CONTRACT,
    apiKey: env.CRYPTO_TRONGRID_API_KEY || '',
    rateUrl: env.CRYPTO_RATE_URL || CBR_URL,
  };
}

function cryptoAvailable(cfg) {
  return Boolean(cfg.address);
}

async function fetchRubPerUsd(cfg) {
  const res = await httpsJson('GET', cfg.rateUrl, {});
  const rate = Number(res.json && res.json.Valute && res.json.Valute.USD && res.json.Valute.USD.Value);
  if (!(rate > 0)) throw new Error('rate_unavailable');
  return rate;
}

function uniqueCryptoAmount(priceRub, rubPerUsd, taken = [], random = Math.random) {
  const usd = Number(priceRub) / rubPerUsd;
  const micro = Math.round(usd * 1e6);
  const used = new Set(
    Array.from(taken, (amount) => Math.round(Number(amount) * 1e6)).filter(Number.isFinite)
  );
  const microStart = Math.floor(random() * 990000);
  for (let i = 0; i < 990000; i += 1) {
    const amount = micro + 1 + ((microStart + i) % 990000);
    if (!used.has(amount)) return (amount / 1e6).toFixed(6);
  }
  throw new Error('crypto_amount_exhausted');
}

async function scanTransfers(cfg, sinceMs) {
  const url =
    `${cfg.tronGridBase}/v1/accounts/${cfg.address}/transactions/trc20` +
    `?contract_address=${cfg.usdtContract}&only_confirmed=true&limit=200&min_timestamp=${Math.max(0, sinceMs)}`;
  const headers = cfg.apiKey ? { 'TRON-PRO-API-KEY': cfg.apiKey } : {};
  const res = await httpsJson('GET', url, headers);
  if (res.status !== 200) throw new Error(`trongrid ${res.status}: ${res.body.slice(0, 200)}`);
  return (res.json && res.json.data) || [];
}

function findMatchingTransfer(transfers, address, amountUsdt, usedTransactionIds) {
  const expected = Math.round(Number(amountUsdt) * 1e6);
  const used = usedTransactionIds instanceof Set ? usedTransactionIds : new Set(usedTransactionIds || []);
  for (const tx of transfers || []) {
    if (!tx || tx.to !== address) continue;
    if (tx.type && tx.type !== 'Transfer') continue;
    if (tx.token_info && tx.token_info.address && tx.token_info.address !== USDT_CONTRACT) continue;
    if (tx.transaction_id && used.has(tx.transaction_id)) continue;
    if (Number(tx.value) === expected) return tx;
  }
  return null;
}

module.exports = {
  cryptoConfig,
  cryptoAvailable,
  fetchRubPerUsd,
  uniqueCryptoAmount,
  scanTransfers,
  findMatchingTransfer,
  USDT_CONTRACT,
};
