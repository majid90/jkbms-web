// Small AES-ECB encryptor (PKCS7 padding, output Base64).
// The platform's puzzle check needs it, and the browser's built-in crypto has no ECB mode.
(function (root) {
  var SBOX = new Uint8Array(256), RCON = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];

  (function buildSbox() {
    var p = 1, q = 1;
    do {
      p = p ^ ((p << 1) & 0xff) ^ (p & 0x80 ? 0x1b : 0);
      q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 0xff;
      if (q & 0x80) q ^= 0x09;
      var x = q ^ ((q << 1) | (q >> 7)) ^ ((q << 2) | (q >> 6)) ^ ((q << 3) | (q >> 5)) ^ ((q << 4) | (q >> 4));
      SBOX[p] = (x ^ 0x63) & 0xff;
    } while (p !== 1);
    SBOX[0] = 0x63;
  })();

  function xtime(a) { return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff; }

  function expandKey(key) {
    var nk = key.length / 4, rounds = nk + 6, w = new Uint8Array(16 * (rounds + 1));
    w.set(key);
    var t = new Uint8Array(4);
    for (var i = nk; i < 4 * (rounds + 1); i++) {
      for (var j = 0; j < 4; j++) t[j] = w[(i - 1) * 4 + j];
      if (i % nk === 0) {
        t = new Uint8Array([SBOX[t[1]] ^ RCON[i / nk - 1], SBOX[t[2]], SBOX[t[3]], SBOX[t[0]]]);
      } else if (nk > 6 && i % nk === 4) {
        t = new Uint8Array([SBOX[t[0]], SBOX[t[1]], SBOX[t[2]], SBOX[t[3]]]);
      }
      for (var k = 0; k < 4; k++) w[i * 4 + k] = w[(i - nk) * 4 + k] ^ t[k];
    }
    return { w: w, rounds: rounds };
  }

  function encryptBlock(s, ek) {
    var r, i;
    for (i = 0; i < 16; i++) s[i] ^= ek.w[i];
    for (r = 1; r <= ek.rounds; r++) {
      for (i = 0; i < 16; i++) s[i] = SBOX[s[i]];
      var t = s.slice();                       // ShiftRows (state is column-major)
      for (var c = 0; c < 4; c++) for (var rw = 0; rw < 4; rw++) s[c * 4 + rw] = t[((c + rw) % 4) * 4 + rw];
      if (r !== ek.rounds) {                   // MixColumns
        for (c = 0; c < 4; c++) {
          var a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
          s[c * 4] = xtime(a0) ^ (xtime(a1) ^ a1) ^ a2 ^ a3;
          s[c * 4 + 1] = a0 ^ xtime(a1) ^ (xtime(a2) ^ a2) ^ a3;
          s[c * 4 + 2] = a0 ^ a1 ^ xtime(a2) ^ (xtime(a3) ^ a3);
          s[c * 4 + 3] = (xtime(a0) ^ a0) ^ a1 ^ a2 ^ xtime(a3);
        }
      }
      for (i = 0; i < 16; i++) s[i] ^= ek.w[r * 16 + i];
    }
  }

  function utf8(str) { return new TextEncoder().encode(str); }

  function b64(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  // text and key are strings; the key must be 16, 24 or 32 bytes long.
  function aesEcbBase64(text, keyText) {
    var key = utf8(keyText);
    if ([16, 24, 32].indexOf(key.length) < 0) throw new Error("bad key length");
    var data = utf8(text), pad = 16 - (data.length % 16), out = new Uint8Array(data.length + pad);
    out.set(data);
    out.fill(pad, data.length);
    var ek = expandKey(key);
    for (var o = 0; o < out.length; o += 16) {
      var blk = out.slice(o, o + 16);
      encryptBlock(blk, ek);
      out.set(blk, o);
    }
    return b64(out);
  }

  root.aesEcbBase64 = aesEcbBase64;
  if (typeof module !== "undefined") module.exports = { aesEcbBase64: aesEcbBase64 };
})(typeof window !== "undefined" ? window : globalThis);
