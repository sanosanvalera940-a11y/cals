function calculate(src) {
  const s = src.replace(/\s+/g, '').replace(/,/g, '.').replace(/[×x]/g, '*').replace(/[÷:]/g, '/').replace(/−/g, '-');
  let i = 0;
  const eat = c => s[i] === c && ++i;
  const sum = () => { let v = term(); for (;;) { if (eat('+')) v += term(); else if (eat('-')) v -= term(); else return v; } };
  const term = () => { let v = unary(); for (;;) { if (eat('*')) v *= unary(); else if (eat('/')) v /= unary(); else return v; } };
  const unary = () => eat('-') ? -unary() : power();
  const power = () => { let v = atom(); if (eat('%')) v /= 100; return eat('^') ? v ** unary() : v; };
  const atom = () => {
    if (eat('√')) return Math.sqrt(atom());
    if (eat('(')) { const v = sum(); if (!eat(')')) throw Error('Не хватает скобки'); return v; }
    const m = /^\d+(\.\d*)?|^\.\d+/.exec(s.slice(i));
    if (!m) throw Error('Проверь пример');
    i += m[0].length; return Number(m[0]);
  };
  const v = sum();
  if (i < s.length) throw Error('Проверь пример');
  if (!Number.isFinite(v)) throw Error('Так посчитать нельзя');
  return Number(v.toPrecision(12));
}
if (typeof module !== 'undefined') module.exports = calculate;
