const test = require('node:test');
const assert = require('node:assert/strict');
const { subnet, dotted } = require('./model.js');

test('ordinary /26, mask and equal split', () => {
  const s = subnet('192.0.2.130/26');
  assert.equal(s.mask, '255.255.255.192');
  assert.deepEqual(
    [s.first, s.last, s.broadcast, s.hosts],
    ['192.0.2.129', '192.0.2.190', '192.0.2.191', 62],
  );
  assert.deepEqual(s.children, ['192.0.2.128/27', '192.0.2.160/27']);
});
test('zero route, point-to-point and single host', () => {
  const z = subnet('255.255.255.255/0');
  assert.deepEqual([z.mask, z.size, z.broadcast], ['0.0.0.0', 4294967296, '255.255.255.255']);
  const p = subnet('203.0.113.5/31');
  assert.deepEqual(
    [p.hosts, p.first, p.last, p.broadcast],
    [2, '203.0.113.4', '203.0.113.5', null],
  );
  const h = subnet('255.255.255.255/32');
  assert.deepEqual([h.hosts, h.children, dotted(h.base)], [1, [], '255.255.255.255']);
});
test('all prefix lengths contain their input address', () => {
  for (let bits = 0; bits <= 32; bits++) {
    const s = subnet('198.51.100.67/' + bits);
    assert.ok(s.base <= s.address && s.address <= s.end);
    assert.equal(s.end - s.base + 1, 2 ** (32 - bits));
  }
  for (const x of ['1/8', '01.2.3.4/3', '0.0.0.0/33', '1.2.3.256/0', '1.2.3.4//1', '1.2.3.4/'])
    assert.throws(() => subnet(x));
});

test('408 练习与推演参数一致', () => {
  const quiz = require('./questions.js');
  const [a, b, c] = quiz.map((q) => subnet(...q.params));
  assert.ok(b.hosts >= 50 && b.size / 2 - 2 < 50);
  assert.deepEqual(
    quiz.map((q) => q.options[q.key]),
    [dotted(a.base), '/' + b.bits, c.last],
  );
});
