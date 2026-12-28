'use strict';
// Arithmetic stays unsigned, including both boundaries of the /0 interval.
function dotted(n) {
  return [24, 16, 8, 0].map((bits) => Math.floor(n / 2 ** bits) % 256).join('.');
}

function subnet(cidr) {
  const [ip, prefix, ...extra] = cidr.trim().split('/');
  const octets = ip.split('.');
  if (
    extra.length ||
    !/^(?:0|[1-9]\d?)$/.test(prefix) ||
    +prefix > 32 ||
    octets.length !== 4 ||
    octets.some((o) => !/^(?:0|[1-9]\d{0,2})$/.test(o) || +o > 255)
  )
    throw Error('请输入 IPv4 地址和前缀长度，如 192.0.2.130/26。每段为 0 至 255，前缀为 0 至 32。');
  const address = octets.reduce((n, o) => 256 * n + Number(o), 0);
  const bits = Number(prefix);
  const size = 2 ** (32 - bits);
  const base = Math.floor(address / size) * size;
  const end = base + size - 1;
  const reserved = bits < 31 ? 1 : 0;
  return {
    bits,
    address,
    size,
    base,
    end,
    mask: dotted(2 ** 32 - size),
    hosts: size - 2 * reserved,
    first: dotted(base + reserved),
    last: dotted(end - reserved),
    broadcast: bits < 31 ? dotted(end) : null,
    children: bits === 32 ? [] : [base, base + size / 2].map((n) => dotted(n) + '/' + (bits + 1)),
  };
}
if (typeof module !== 'undefined') module.exports = { subnet, dotted };
