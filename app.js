'use strict';
const $ = (id) => document.getElementById(id);
let current;

// Preserve keyboard focus while toggling bits.
const keys = [];
for (let octet = 0; octet < 4; octet++) {
  const group = document.createElement('div');
  group.className = 'octet';
  const number = document.createElement('strong');
  group.append(number);
  for (let k = 0; k < 8; k++) {
    const i = octet * 8 + k;
    const button = document.createElement('button');
    button.onclick = () => {
      const value = (current.address ^ (1 << (31 - i))) >>> 0;
      render(dotted(value) + '/' + current.bits);
    };
    group.append(button);
    keys.push(button);
  }
  $('bits').append(group);
}

function render(cidr) {
  const alert = document.querySelector('[role=alert]');
  try {
    current = subnet(cidr);
  } catch (error) {
    alert.textContent = error.message + ' 下方保留上次结果。';
    return;
  }
  alert.textContent = '';
  const { bits, address, mask, size, base, hosts, first, last, broadcast, children } = current;
  $('address').textContent = $('input').value = dotted(address) + '/' + bits;
  $('slider').value = bits;
  $('prefix').textContent = '/' + bits;
  $('legend').innerHTML = `<b>网络位 ${bits}</b>　/　<b>主机位 ${32 - bits}</b>`;
  const binary = address.toString(2).padStart(32, '0');
  keys.forEach((button, i) => {
    button.textContent = binary[i];
    button.classList.toggle('host', i >= bits);
    button.setAttribute(
      'aria-label',
      `第 ${i + 1} 位，${i < bits ? '网络' : '主机'}位，当前为 ${binary[i]}，点击翻转`,
    );
  });
  document
    .querySelectorAll('.octet strong')
    .forEach((element, k) => (element.textContent = dotted(address).split('.')[k]));
  $('math').textContent =
    `${dotted(address)} AND ${mask} = ${dotted(base)}　·　2^${32 - bits} = ${size.toLocaleString('en-US')} 个地址`;
  $('stats').innerHTML = [
    ['网络地址', dotted(base)],
    ['子网掩码', mask],
    ['广播地址', broadcast ?? '无'],
    ['首个可用地址', first],
    ['末个可用地址', last],
    ['可用地址数', hosts.toLocaleString('en-US')],
  ]
    .map(
      ([label, value]) =>
        `<div class="stat"><small>${label}</small><strong>${value}</strong></div>`,
    )
    .join('');
  $('detail').textContent =
    bits === 32
      ? '/32 表示单个主机地址，无广播地址。'
      : bits === 31
        ? '按 RFC 3021 的点对点链路解释 /31，两个地址都可用，无广播地址。'
        : `主机位全 0 为网络地址，全 1 为广播地址。按普通子网计算，扣除这两个地址，剩余 ${hosts.toLocaleString('en-US')} 个。未排除特殊用途地址段。`;
  $('parent').disabled = bits === 0;
  $('children').replaceChildren(
    ...children.map((child) => {
      const b = document.createElement('button');
      b.textContent = child;
      b.onclick = () => render(child);
      return b;
    }),
  );
  if (!children.length) $('children').textContent = '/32 已经是最小地址块。';
}

$('parent').onclick = () => render(dotted(current.address) + '/' + (current.bits - 1));
$('slider').oninput = (e) => render(dotted(current.address) + '/' + e.target.value);
document.querySelector('form').onsubmit = (e) => {
  e.preventDefault();
  render($('input').value);
};
for (const [id, example] of [
  ['normal', '192.0.2.130/26'],
  ['pair', '198.51.100.7/31'],
  ['single', '203.0.113.17/32'],
]) {
  $(id).onclick = () => render(example);
}
render($('input').value);
