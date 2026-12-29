/* =====================================================================
   Cartas desenhadas em SVG (viewBox 200 x 340). Nenhuma imagem externa.
   Cada arcano é um emblema inspirado nos símbolos do Tarô de Marselha.
   ===================================================================== */
(function () {
  'use strict';

  var OURO = '#c9a45c', CLARO = '#eadbb2', SANGUE = '#a3121f', VINHO = '#4a0d18', NOITE = '#0d0709';

  // ---------- Pequenos construtores de formas ----------
  function p(d, fill, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" ' + (extra || '') + '/>'; }
  function c(x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" ' + (extra || '') + '/>'; }
  function r(x, y, w, h, fill, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || 'none') + '" ' + (extra || '') + '/>'; }
  function g(transform, conteudo) { return '<g transform="' + transform + '">' + conteudo + '</g>'; }
  function repetir(n, fn) { var s = ''; for (var i = 0; i < n; i++) s += fn(i); return s; }

  /** Estrela de várias pontas centrada em (x, y). */
  function estrela(x, y, fora, dentro, pontas, fill) {
    var pts = [];
    for (var i = 0; i < pontas * 2; i++) {
      var raio = i % 2 ? dentro : fora;
      var a = (Math.PI * i) / pontas - Math.PI / 2;
      pts.push((x + raio * Math.cos(a)).toFixed(1) + ',' + (y + raio * Math.sin(a)).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + (fill || OURO) + '"/>';
  }
  function raios(x, y, r1, r2, n) {
    return repetir(n, function (i) {
      return g('rotate(' + (360 / n) * i + ' ' + x + ' ' + y + ')', p('M' + x + ' ' + (y - r1) + 'V' + (y - (i % 2 ? r2 - 10 : r2))));
    });
  }
  function coroa(x, y, s) {
    return g('translate(' + x + ' ' + y + ') scale(' + s + ')',
      p('M-24 12 L-28 -14 L-13 -2 L0 -20 L13 -2 L28 -14 L24 12 Z', VINHO) + p('M-24 18H24') +
      c(-28, -17, 3, OURO) + c(0, -23, 3, OURO) + c(28, -17, 3, OURO));
  }
  function coluna(x) {
    return r(x - 8, 78, 16, 182, VINHO) + r(x - 13, 68, 26, 10) + r(x - 13, 260, 26, 10) + p('M' + (x - 2) + ' 84V254M' + (x + 3) + ' 84V254');
  }

  // ---------- Os 22 emblemas ----------
  var EMBLEMAS = {
    1: function () { // O Mago: os quatro instrumentos sobre a mesa
      return p('M82 82c-14-18-34 0-18 10s28-16 36-20 34-8 36 10-22 16-36-0-10-10-18 0z') +
        p('M34 208H166L156 224H44Z', VINHO) + p('M52 224L40 278M148 224L160 278M100 224V264') +
        p('M54 176h30c0 18-8 24-15 24s-15-6-15-24zM69 200v8M59 208h20', VINHO) +
        c(106, 193, 14, VINHO) + estrela(106, 193, 10, 4, 5) +
        p('M128 206L156 164 152 158 124 202ZM120 198l14 12', CLARO) +
        p('M100 176L130 106', null, 'stroke-width="5"') + c(132, 101, 6, SANGUE);
    },
    2: function () { // A Papisa: livro aberto, colunas e crescente
      return coluna(38) + coluna(162) + p('M56 84Q100 108 144 84V170Q100 150 56 170Z', VINHO, 'opacity=".75"') +
        p('M112 96a24 24 0 1 1 -24 -4a18 18 0 1 0 24 4z', CLARO) +
        p('M100 196Q78 180 56 188V236Q78 228 100 244Q122 228 144 236V188Q122 180 100 196ZV244', NOITE) +
        p('M64 200q16-4 28 6M64 212q16-4 28 6M108 206q12-10 28-6M108 218q12-10 28-6');
    },
    3: function () { // A Imperatriz: coroa, escudo da águia e cetro
      return coroa(100, 92, 1.3) +
        p('M66 138H134V188Q134 228 100 248Q66 228 66 188Z', VINHO) +
        p('M100 158l8 10 24-8-10 18 8 6-18 4 6 24-18-14-18 14 6-24-18-4 8-6-10-18 24 8z', OURO) + c(100, 160, 6, OURO) +
        p('M154 270V118') + c(154, 108, 9, SANGUE) + p('M154 99V86M148 92h12') +
        p('M50 262q-10-30 6-52M56 240q-14-2-18-14M52 228q10-4 12-16M56 252q12-2 18-12');
    },
    4: function () { // O Imperador: trono de pedra, cetro e orbe
      return r(48, 108, 104, 150, VINHO) + r(58, 118, 84, 100) + p('M40 258H160V274H40Z', NOITE) +
        p('M48 108q-20-4-18-24q16-4 18 12M152 108q20-4 18-24q-16-4-18 12') +
        coroa(100, 92, 1) + c(78, 186, 20, NOITE) + p('M58 186H98M78 166V150M70 157h16') +
        p('M122 236V146', null, 'stroke-width="5"') + estrela(122, 134, 15, 6, 4);
    },
    5: function () { // O Papa: tiara tripla e chaves cruzadas
      return coluna(36) + coluna(164) +
        p('M74 150Q74 92 100 76Q126 92 126 150Z', VINHO) + p('M76 136H124M78 118H122M84 100H116') + p('M100 76V58M92 66h16') +
        g('rotate(35 100 208)', p('M100 172V258M100 246h12M100 236h10') + c(100, 162, 11)) +
        g('rotate(-35 100 208)', p('M100 172V258M100 246h-12M100 236h-10') + c(100, 162, 11)) +
        c(100, 208, 5, SANGUE);
    },
    6: function () { // Os Enamorados: o Cupido arma a flecha sobre três figuras
      var asa = p('M90 98Q62 62 30 80Q48 84 50 94Q38 96 36 104Q54 102 62 110Q56 114 58 120Q76 112 90 108Z', VINHO);
      var figura = function (x, cor) { return c(x, 208, 12, NOITE) + p('M' + (x - 20) + ' 272Q' + (x - 18) + ' 224 ' + x + ' 224Q' + (x + 18) + ' 224 ' + (x + 20) + ' 272Z', cor); };
      return raios(100, 100, 36, 48, 16) + asa + g('matrix(-1 0 0 1 200 0)', asa) +
        c(100, 92, 12, CLARO) + p('M90 108H110L104 126H96Z', VINHO) +
        p('M68 124Q100 158 132 124', null, 'stroke-width="3.5"') + p('M68 124L100 112 132 124') +
        p('M100 112V180M91 170L100 184 109 170') +
        figura(52, VINHO) + figura(148, VINHO) + figura(100, SANGUE) + p('M28 276H172');
    },
    7: function () { // O Carro: dossel, carro e dois cavalos
      var cavalo = p('M76 262L70 228Q68 206 80 192L78 176 90 188Q100 196 96 212L106 224 100 232 86 226V262Z', VINHO) + c(84, 204, 2, CLARO);
      var roda = function (x) { return c(x, 180, 19, NOITE) + raios(x, 180, 0, 19, 8) + c(x, 180, 4, OURO); };
      return p('M50 96Q100 62 150 96Z', SANGUE) + p('M58 96V136M142 96V136') + estrela(100, 118, 11, 5, 8) +
        r(58, 136, 84, 46, VINHO) + coroa(100, 158, .6) + roda(46) + roda(154) +
        g('translate(-20 4)', cavalo) + g('translate(220 4) scale(-1 1)', cavalo) + p('M30 272H170');
    },
    8: function () { // A Justiça: balança e espada
      return p('M100 66L108 84V210H92V84Z', CLARO) + p('M74 212H126') + p('M100 212V250') + c(100, 258, 8, SANGUE) +
        p('M44 120Q100 104 156 120') + c(100, 112, 5, OURO) +
        p('M44 120L26 176M44 120L62 176M156 120L138 176M156 120L174 176') +
        p('M24 176H64Q58 196 44 196T24 176ZM136 176H176Q170 196 156 196T136 176Z', VINHO);
    },
    9: function () { // O Eremita: lanterna e bastão
      return c(86, 150, 58, OURO, 'opacity=".12" stroke="none"') + c(86, 150, 38, OURO, 'opacity=".16" stroke="none"') +
        raios(86, 150, 42, 62, 20) +
        p('M68 126H104L112 176H60Z', NOITE) + p('M60 176H112V184H60ZM72 126L86 110 100 126', VINHO) + c(86, 104, 7) +
        p('M86 138Q100 156 86 170Q72 156 86 138Z', OURO) +
        p('M146 276V96Q146 74 162 78Q174 86 162 98', null, 'stroke-width="6"') +
        p('M24 276L58 240 82 262 112 228 146 276');
    },
    10: function () { // A Roda da Fortuna
      return c(100, 180, 66, VINHO) + c(100, 180, 54, NOITE) + raios(100, 180, 0, 54, 6) +
        repetir(6, function (i) { return g('rotate(' + (60 * i + 30) + ' 100 180)', estrela(100, 120, 5, 2, 4)); }) +
        c(100, 180, 12, SANGUE) + p('M100 180h30v20h10') +
        coroa(100, 88, .7) + c(100, 106, 9, VINHO) +
        p('M100 246L70 280M100 246L130 280M58 280H142');
    },
    11: function () { // A Força: o leão e o sinal do infinito
      return p('M100 98c-14-20-36-2-20 8s30-18 40-16 24 20 4 22-16-24-24-14z') +
        estrela(100, 196, 68, 50, 18, VINHO) + c(100, 196, 42, NOITE) +
        c(68, 164, 11, VINHO) + c(132, 164, 11, VINHO) +
        p('M74 184q10-8 18 0M108 184q10-8 18 0') + c(83, 188, 3, CLARO) + c(117, 188, 3, CLARO) +
        p('M90 204H110L100 214Z', OURO) + p('M100 214v8q-8 8-16 0M100 222q8 8 16 0') +
        p('M80 226Q100 250 120 226', SANGUE) + p('M70 206H40M72 214L44 224M130 206H160M128 214L156 224');
    },
    12: function () { // O Enforcado: suspenso por um pé
      return p('M42 270V80M158 270V80', null, 'stroke-width="9"') + p('M30 80H170', null, 'stroke-width="7"') +
        p('M42 108l-12-10M42 150l-12-10M158 122l12-10M158 164l12-10') +
        p('M100 80V104') + p('M100 104V166M100 128L128 146 101 160') +
        p('M86 166H114L108 214H92Z', SANGUE) + p('M88 208L72 190M112 208L128 190') +
        c(100, 232, 26, OURO, 'opacity=".18" stroke="none"') + raios(100, 232, 20, 34, 14) + c(100, 230, 14, VINHO) +
        p('M24 272H176');
    },
    13: function () { // Arcano XIII: a foice e os brotos
      return p('M58 270L128 76', null, 'stroke-width="7"') + p('M128 76Q70 62 34 126Q76 92 120 100Z', CLARO) +
        p('M128 150c-24 0-36 16-36 32 0 12 6 18 14 22v14h44v-14c8-4 14-10 14-22 0-16-12-32-36-32z', VINHO) +
        c(114, 184, 8, NOITE) + c(142, 184, 8, NOITE) + p('M128 194l-5 10h10z', NOITE) + p('M116 208v10M128 208v10M140 208v10') +
        p('M26 272H176') + p('M44 272q0-20 14-26q4 18-14 26zM150 272q-2-24 16-30q2 20-16 30zM100 272v-18q-14-2-14-14q14 0 14 14q2-16 16-14q0 14-16 14');
    },
    14: function () { // A Temperança: água entre dois vasos
      var vaso = p('M-18-26H18L12-16Q28 0 18 24Q0 38-18 24Q-28 0-12-16Z', VINHO) + p('M-20 4H20');
      return p('M100 84Q62 62 26 92Q58 90 70 108Q42 108 36 126Q70 118 92 126M100 84Q138 62 174 92Q142 90 130 108Q158 108 164 126Q130 118 108 126') +
        c(100, 96, 15, NOITE) + estrela(100, 74, 7, 3, 6) +
        g('translate(68 160) rotate(40)', vaso) + g('translate(132 232) rotate(-12)', vaso) +
        p('M92 156Q124 166 128 206M98 148Q136 158 138 206', null, 'stroke="#9fc3cf"') +
        p('M30 276q18-10 36 0t36 0t36 0t36 0');
    },
    15: function () { // O Diabo: chifres, asas e cordas frouxas
      return p('M78 130Q48 112 26 70Q22 122 52 140Q34 142 24 158Q52 156 66 170M122 130Q152 112 174 70Q178 122 148 140Q166 142 176 158Q148 156 134 170', VINHO) +
        p('M76 124Q52 108 62 78Q68 102 90 108M124 124Q148 108 138 78Q132 102 110 108', CLARO) +
        p('M70 122Q100 96 130 122L120 160 100 184 80 160Z', SANGUE) +
        p('M80 134l16 7M120 134l-16 7M90 166q10 6 20 0') + estrela(100, 122, 8, 3, 5) +
        r(78, 200, 44, 30, VINHO) + r(68, 230, 64, 12, NOITE) +
        p('M78 212Q40 210 44 246M122 212Q160 210 156 246') + c(44, 256, 11, NOITE) + c(156, 256, 11, NOITE) +
        p('M32 282q0-16 12-16t12 16M144 282q0-16 12-16t12 16');
    },
    16: function () { // A Torre: o topo se abre
      return p('M70 276L76 140H124L130 276Z', VINHO) +
        p('M76 168H124M74 200H126M72 232H128M100 140V168M88 168V200M112 200V232M90 232V276') +
        p('M92 276v-22q8-12 16 0v22', NOITE) + r(94, 178, 12, 16, OURO) +
        g('rotate(24 130 104)', p('M106 118V90h10v10h10V90h10v10h10V90h10v28Z', VINHO)) +
        p('M24 62L72 98 60 102 104 134 62 120 74 114Z', OURO) +
        p('M84 140q-8-22 6-30q0 14 10 16q-2-20 16-26q-6 18 8 30', SANGUE) +
        c(40, 180, 4, OURO) + c(160, 186, 5, SANGUE) + c(48, 232, 3, SANGUE) + c(156, 236, 4, OURO) + c(34, 134, 3, CLARO) + c(170, 148, 3, CLARO) +
        p('M24 276H176');
    },
    17: function () { // A Estrela: oito estrelas e duas jarras
      var menores = [[46, 88], [154, 88], [34, 142], [166, 142], [66, 170], [134, 170], [100, 62]];
      var jarra = p('M-10-20H10L6-12Q18 4 8 20H-8Q-18 4-6-12Z', VINHO);
      return estrela(100, 126, 46, 17, 8) + estrela(100, 126, 24, 8, 8, SANGUE) +
        menores.map(function (m) { return estrela(m[0], m[1], 10, 4, 8, CLARO); }).join('') +
        g('translate(68 208) rotate(-42)', jarra) + g('translate(132 208) rotate(42)', jarra) +
        p('M56 222q-12 18-10 40M144 222q12 18 10 40', null, 'stroke="#9fc3cf"') +
        p('M26 262q18-10 37 0t37 0t37 0t37 0M38 276q16-9 31 0t31 0t31 0t31 0', null, 'stroke="#9fc3cf"');
    },
    18: function () { // A Lua: torres, gotas e o lago
      var torre = function (x) { return p('M' + (x - 14) + ' 222V166h7v7h6v-7h2v7h6v-7h7V222Z', VINHO) + r(x - 3, 184, 6, 10, OURO); };
      return c(100, 108, 34, CLARO) + p('M110 76a34 34 0 0 1 0 64a44 44 0 0 0 0-64z', OURO) +
        p('M92 98q-10 8 0 14M80 102q6-4 10 0M90 122q6 4 12 0', null, 'stroke="' + VINHO + '"') +
        raios(100, 108, 40, 56, 22) + torre(36) + torre(164) +
        [[62, 176], [84, 190], [100, 170], [116, 190], [138, 176]].map(function (d) {
          return p('M' + d[0] + ' ' + d[1] + 'q6 9 0 12q-6-3 0-12z', OURO);
        }).join('') +
        r(40, 236, 120, 42, '#132530', 'rx="20"') +
        p('M100 246v24M90 250h20M92 258h16M94 266h12', null, 'stroke="' + CLARO + '"') +
        p('M92 248q-16-4-18-14q10 0 12 8M108 248q16-4 18-14q-10 0-12 8', null, 'stroke="' + CLARO + '"');
    },
    19: function () { // O Sol: rosto, raios e o muro
      return raios(100, 130, 46, 78, 24) + c(100, 130, 40, OURO) +
        p('M82 120q7-6 14 0M104 120q7-6 14 0M100 122v16h-6M84 146q16 14 32 0', null, 'stroke="' + VINHO + '"') +
        c(89, 126, 3, VINHO) + c(111, 126, 3, VINHO) +
        r(28, 240, 144, 34, VINHO) + p('M28 257H172M52 240v17M92 240v17M132 240v17M72 257v17M112 257v17M152 257v17') +
        c(78, 214, 9, NOITE) + c(122, 214, 9, NOITE) + p('M78 223V240M122 223V240M78 228L100 222 122 228');
    },
    20: function () { // O Julgamento: a trombeta e o despertar
      return raios(100, 106, 20, 48, 18) + p('M42 108q-4-22 20-20q6-24 38-20q30-6 38 18q26-4 20 22z', VINHO) +
        p('M84 100L130 164 150 148 96 92Z', OURO) + p('M128 168q18 4 26-20') +
        p('M104 120h30v24l-15-8-15 8z', CLARO) + p('M119 122v12M112 127h14', null, 'stroke="' + SANGUE + '"') +
        p('M62 232H138L130 274H70Z', NOITE) + c(100, 204, 11, VINHO) + p('M100 215V232M100 222L78 196M100 222L122 196') +
        c(44, 238, 9, VINHO) + c(156, 238, 9, VINHO) + p('M32 274q0-26 12-26t12 26M144 274q0-26 12-26t12 26');
    },
    21: function () { // O Mundo: a guirlanda e os quatro viventes
      var folhas = repetir(28, function (i) {
        var a = (Math.PI * 2 * i) / 28;
        var x = 100 + 50 * Math.cos(a), y = 172 + 82 * Math.sin(a);
        var giro = Math.atan2(82 * Math.cos(a), -50 * Math.sin(a)) * 180 / Math.PI;
        return g('translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + giro.toFixed(0) + ')', p('M-10 0Q0-9 10 0Q0 9-10 0Z', VINHO));
      });
      var canto = function (x, y, simbolo) { return c(x, y, 17, NOITE) + simbolo; };
      return folhas + c(100, 132, 11, CLARO) + p('M100 143V186L116 224M100 186L90 206 112 212M100 156L76 142M100 156L126 170') +
        p('M86 160Q120 170 96 200', null, 'stroke="' + SANGUE + '" stroke-width="6"') +
        canto(36, 78, p('M26 80q10-16 20 0M30 86h12') + c(36, 74, 4, OURO)) +
        canto(164, 78, p('M154 74q10 4 10 12q0-8 10-12M164 70v10')) +
        canto(36, 266, estrela(36, 266, 11, 7, 10)) +
        canto(164, 266, p('M154 258q0 10 10 8q10 2 10-8M158 266l6 14 6-14'));
    },
    22: function () { // O Louco: trouxa, penhasco e o animal
      return c(148, 96, 22, OURO) + raios(148, 96, 26, 36, 14) +
        p('M24 262H120L134 282M120 262L112 282') +
        p('M112 130L48 108', null, 'stroke-width="4"') + c(44, 106, 18, VINHO) + p('M36 94l16 24') +
        c(108, 106, 13, VINHO) + p('M94 100Q106 74 134 88Q116 88 120 102Z', SANGUE) + c(134, 88, 4, OURO) +
        p('M100 122H122L130 188H92Z', VINHO) + p('M96 152h30M100 122l-8 12 12-2 6 10 6-10 12 2-8-12') +
        p('M102 188L86 228 70 258M120 188L128 226 130 262') + p('M120 140L150 170 146 260') +
        p('M34 260q-4-28 14-32l8-14 4 14q18 2 22-12l8 8q-4 20-20 18l2 18M44 244v18', NOITE);
    }
  };

  /** Moldura ornamentada comum à frente e ao verso. */
  function moldura(id) {
    var canto = p('M14 40V14H40M14 30q16 0 16-16M20 20l10 10') + c(22, 22, 2.5, OURO);
    return '<defs><radialGradient id="' + id + '" cx="50%" cy="42%" r="70%">' +
      '<stop offset="0" stop-color="#3a0d17"/><stop offset="1" stop-color="' + NOITE + '"/></radialGradient></defs>' +
      r(1, 1, 198, 338, 'url(#' + id + ')', 'rx="12"') +
      r(7, 7, 186, 326, null, 'rx="8"') + r(11, 11, 178, 318, null, 'rx="5" stroke-width=".8"') +
      canto + g('matrix(-1 0 0 1 200 0)', canto) + g('matrix(1 0 0 -1 0 340)', canto) + g('matrix(-1 0 0 -1 200 340)', canto);
  }
  function svg(conteudo, rotulo) {
    var acess = rotulo ? 'role="img" aria-label="' + rotulo + '"' : 'aria-hidden="true"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 340" ' + acess +
      ' stroke="' + OURO + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + conteudo + '</svg>';
  }
  function texto(x, y, conteudo, tamanho, extra) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + CLARO + '" stroke="none" font-family="Cinzel, Georgia, serif" font-size="' + tamanho + '" ' + (extra || '') + '>' + conteudo + '</text>';
  }

  window.Cartas = {
    frente: function (numero, arcano) {
      // nomes longos são comprimidos para não invadir os cantos da moldura
      var longo = arcano.nome.length > 10;
      var nome = arcano.nome.toUpperCase();
      return svg(
        moldura('fundoFrente') +
        texto(100, 42, arcano.romano, 20, 'letter-spacing="2"') + p('M58 50H142') +
        EMBLEMAS[numero]() +
        p('M24 290H176') +
        texto(100, 313, nome, longo ? 12.5 : 14, 'font-weight="700" letter-spacing="1"' + (longo ? ' textLength="128" lengthAdjust="spacingAndGlyphs"' : '')),
        'Carta ' + arcano.romano + ', ' + arcano.nome
      );
    },
    verso: function () {
      return svg(
        moldura('fundoVerso') +
        c(100, 170, 70) + c(100, 170, 62, null, 'stroke-width=".8"') + raios(100, 170, 74, 92, 32) +
        estrela(100, 170, 60, 24, 8, VINHO) +
        p('M62 170Q100 134 138 170Q100 206 62 170Z', NOITE) + c(100, 170, 15, SANGUE) + c(100, 170, 6, NOITE) +
        p('M108 48a20 20 0 1 1 -22 -2a15 15 0 1 0 22 2z', OURO) +
        p('M92 290a20 20 0 1 0 22 2a15 15 0 1 1 -22 -2z', OURO) +
        estrela(46, 70, 7, 2, 4) + estrela(154, 70, 7, 2, 4) + estrela(46, 270, 7, 2, 4) + estrela(154, 270, 7, 2, 4)
      );
    }
  };
})();
