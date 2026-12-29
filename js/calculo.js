/* =====================================================================
   Cálculo do arcano anual — funções puras, sem DOM, fáceis de testar.
   Funciona no navegador (objeto global ArcanoCalculo) e no Node.
   ===================================================================== */
(function (global) {
  'use strict';

  var ANO_DE_CALCULO = 2027; // fixo: o site não pergunta o ano

  /** Soma os dígitos de um número inteiro não negativo. Ex.: 15 → 6 */
  function somarDigitos(numero) {
    return String(numero)
      .split('')
      .reduce(function (soma, d) { return soma + Number(d); }, 0);
  }

  /** Aceita apenas 1 ou 2 algarismos dentro do intervalo. Devolve o número ou null. */
  function lerCampo(valor, minimo, maximo) {
    var texto = String(valor).trim();
    if (!/^\d{1,2}$/.test(texto)) return null;
    var n = Number(texto);
    return n >= minimo && n <= maximo ? n : null;
  }

  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  // Fevereiro vai até 29: o ano de nascimento não é pedido, e 29/02 existe nos bissextos
  var DIAS_POR_MES = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  /** Recebe dia e mês já lidos. Devolve '' se a data existe, ou a explicação. */
  function erroDeData(d, m) {
    var limite = DIAS_POR_MES[m - 1];
    if (d <= limite) return '';
    var doisDigitos = function (n) { return ('0' + n).slice(-2); };
    return 'A data ' + doisDigitos(d) + '/' + doisDigitos(m) + ' não existe: ' +
      MESES[m - 1] + ' vai até o dia ' + limite + '.';
  }

  /**
   * Regra:
   * 1) soma os dígitos do dia e do mês separadamente;
   * 2) soma os dígitos do ano (2+0+2+7 = 11);
   * 3) soma os três resultados;
   * 4) enquanto passar de 22, soma os dígitos de novo.
   * O número 22 corresponde a O Louco.
   */
  function calcularArcano(dia, mes) {
    var d = lerCampo(dia, 1, 31);
    var m = lerCampo(mes, 1, 12);
    if (d === null) throw new RangeError('Dia inválido: use um número de 1 a 31.');
    if (m === null) throw new RangeError('Mês inválido: use um número de 1 a 12.');
    if (erroDeData(d, m)) throw new RangeError(erroDeData(d, m));

    var somaDia = somarDigitos(d);
    var somaMes = somarDigitos(m);
    var somaAno = somarDigitos(ANO_DE_CALCULO);
    var total = somaDia + somaMes + somaAno;

    var reducoes = []; // guarda os passos para mostrar a conta na tela
    var arcano = total;
    while (arcano > 22) {
      arcano = somarDigitos(arcano);
      reducoes.push(arcano);
    }

    return {
      dia: d, mes: m, ano: ANO_DE_CALCULO,
      somaDia: somaDia, somaMes: somaMes, somaAno: somaAno,
      total: total, reducoes: reducoes, arcano: arcano
    };
  }

  /** Caso de teste obrigatório: 15/07 → 24 → 6 (Os Enamorados). */
  function verificarExemplo() {
    var r = calcularArcano(15, 7);
    return r.total === 24 && r.arcano === 6;
  }

  var api = {
    ANO_DE_CALCULO: ANO_DE_CALCULO,
    somarDigitos: somarDigitos,
    lerCampo: lerCampo,
    erroDeData: erroDeData,
    calcularArcano: calcularArcano,
    verificarExemplo: verificarExemplo
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.ArcanoCalculo = api;
})(this);
