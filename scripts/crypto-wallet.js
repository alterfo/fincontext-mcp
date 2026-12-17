'use strict';

const crypto = require('crypto');
const { secp256k1 } = require('@noble/curves/secp256k1.js');
const { keccak_256 } = require('@noble/hashes/sha3.js');

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

function base58Encode(buf) {
  let n = BigInt('0x' + (buf.length ? Buffer.from(buf).toString('hex') : '00'));
  let out = '';
  while (n > 0n) {
    out = ALPHABET[Number(n % 58n)] + out;
    n /= 58n;
  }
  for (const byte of buf) {
    if (byte !== 0) break;
    out = '1' + out;
  }
  return out;
}

function tronAddress(privateKeyHex) {
  const priv = Buffer.from(privateKeyHex, 'hex');
  const pub = secp256k1.getPublicKey(priv, false);
  const hash = Buffer.from(keccak_256(pub.slice(1)));
  const payload = Buffer.concat([Buffer.from([0x41]), hash.slice(12)]);
  const checksum = crypto.createHash('sha256').update(crypto.createHash('sha256').update(payload).digest()).digest().slice(0, 4);
  return base58Encode(Buffer.concat([payload, checksum]));
}

function newWallet() {
  for (;;) {
    const privateKey = crypto.randomBytes(32).toString('hex');
    try {
      return { address: tronAddress(privateKey), privateKey };
    } catch (_err) {
      continue;
    }
  }
}

if (require.main === module) {
  const cmd = process.argv[2] || 'new';
  if (cmd === 'address') {
    process.stdout.write(tronAddress(process.argv[3]) + '\n');
  } else {
    process.stdout.write(JSON.stringify(newWallet()) + '\n');
  }
}

module.exports = { base58Encode, tronAddress, newWallet };
