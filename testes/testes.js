/* Testes do cálculo. Rode com:  node testes/testes.js  (não é usado pelo site) */
'use strict';
const assert = require('node:assert/strict');
const { calcularArcano, somarDigitos, verificarExemplo } = require('../js/calculo.js');

// Exemplo de referência: 15/07 → 1+5+0+7+2+0+2+7 = 24 → 6
assert.equal(calcularArcano(15, 7).total, 24);
assert.equal(calcularArcano(15, 7).arcano, 6);
assert.equal(calcularArcano('15', '07').arcano, 6);
assert.equal(calcularArcano('15', '7').arcano, 6);
assert.ok(verificarExemplo());

assert.equal(somarDigitos(2027), 11);
assert.equal(calcularArcano(29, 9).total, 31);  // maior total possível
assert.equal(calcularArcano(29, 9).arcano, 4);
assert.equal(calcularArcano(29, 7).arcano, 11); // 29 → 11
assert.equal(calcularArcano(29, 8).total, 30);
assert.equal(calcularArcano(19, 9).arcano, 3);  // 30 → 3
assert.equal(calcularArcano(9, 2).arcano, 22);  // 22 não é reduzido (O Louco)

for (const [d, m] of [[0, 1], [32, 1], [1, 0], [1, 13], ['', 1], ['a', 1], ['1.5', 1], [-1, 1], ['015', 1]]) {
  assert.throws(() => calcularArcano(d, m), RangeError, `deveria rejeitar ${d}/${m}`);
}

// Datas inexistentes são rejeitadas; 29/02 vale (anos bissextos)
for (const [d, m] of [[30, 2], [31, 2], [31, 4], [31, 6], [31, 9], [31, 11]]) {
  assert.throws(() => calcularArcano(d, m), /não existe/, `deveria rejeitar ${d}/${m}`);
}
assert.ok(calcularArcano(29, 2));

// Todos os 366 dias do calendário caem entre 1 e 22
let datas = 0;
for (let dia = new Date(2028, 0, 1); dia.getFullYear() === 2028; dia.setDate(dia.getDate() + 1)) {
  const { arcano } = calcularArcano(dia.getDate(), dia.getMonth() + 1);
  assert.ok(arcano >= 1 && arcano <= 22);
  datas++;
}
assert.equal(datas, 366);

console.log('Todos os testes passaram. 15/07 → arcano 6 (Os Enamorados).');
