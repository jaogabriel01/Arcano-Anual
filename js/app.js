/* =====================================================================
   Interface: formulário, virada da carta, texto e brasas de fundo.
   ===================================================================== */
(function () {
  'use strict';

  var calc = window.ArcanoCalculo;

  // Autoverificação do caso de referência (15/07 → 6, Os Enamorados)
  console.assert(calc.verificarExemplo(), 'Falha no cálculo: 15/07 deveria resultar no arcano 6.');

  var $ = function (id) { return document.getElementById(id); };
  var form = $('formulario'), campoDia = $('dia'), campoMes = $('mes'), erro = $('erro');
  var resultado = $('resultado'), carta = $('carta');
  var menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  var temporizador, observador;

  $('verso').innerHTML = window.Cartas.verso();

  /* ---------- Validação ---------- */
  function validar() {
    var mensagens = [], primeiro = null;
    [[campoDia, 1, 31, 'o dia', 'Dia'], [campoMes, 1, 12, 'o mês', 'Mês']].forEach(function (regra) {
      var campo = regra[0], valor = campo.value.trim(), msg = '';
      if (valor === '') msg = 'Informe ' + regra[3] + ' de nascimento.';
      else if (calc.lerCampo(valor, regra[1], regra[2]) === null)
        msg = regra[4] + ' inválido: use um número de ' + regra[1] + ' a ' + regra[2] + '.';
      campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) { mensagens.push(msg); primeiro = primeiro || campo; }
    });
    // campos válidos sozinhos: confere se a combinação existe no calendário
    if (!primeiro) {
      var msgData = calc.erroDeData(Number(campoDia.value), Number(campoMes.value));
      if (msgData) {
        campoDia.setAttribute('aria-invalid', 'true');
        mensagens.push(msgData);
        primeiro = campoDia;
      }
    }
    erro.textContent = mensagens.join(' ');
    if (primeiro) primeiro.focus();
    return !primeiro;
  }

  /* ---------- Montagem do texto ---------- */
  function elemento(tag, texto, classe) {
    var el = document.createElement(tag);
    if (texto) el.textContent = texto;
    if (classe) el.className = classe;
    return el;
  }
  function bloco(titulo, filho) {
    var s = elemento('section', '', 'surgir');
    s.appendChild(elemento('h3', titulo));
    s.appendChild(filho);
    return s;
  }
  function paragrafos(lista, classe) {
    var div = elemento('div', '', classe);
    lista.forEach(function (t) { div.appendChild(elemento('p', t)); });
    return div;
  }
  function itens(lista) {
    var ul = elemento('ul');
    lista.forEach(function (t) { ul.appendChild(elemento('li', t)); });
    return ul;
  }

  /** "1+5 + 0+7 + 2+0+2+7 = 24 → 2+4 = 6" */
  function descreverConta(r) {
    var doisDigitos = function (n) { return ('0' + n).slice(-2).split('').join('+'); };
    var texto = doisDigitos(r.dia) + ' + ' + doisDigitos(r.mes) + ' + ' + String(r.ano).split('').join('+') + ' = ' + r.total;
    var anterior = r.total;
    r.reducoes.forEach(function (n) {
      texto += ' → ' + String(anterior).split('').join('+') + ' = ' + n;
      anterior = n;
    });
    return texto;
  }

  function preencher(r) {
    var a = window.ARCANOS[r.arcano];
    $('frente').innerHTML = window.Cartas.frente(r.arcano, a);
    $('nomeArcano').textContent = a.romano + ' · ' + a.nome;
    $('subtitulo').textContent = a.subtitulo;

    $('palavras').replaceChildren.apply($('palavras'), a.palavras.map(function (p) { return elemento('li', p); }));

    var conta = $('conta');
    conta.textContent = 'Sua conta: ';
    descreverConta(r).split(' → ').forEach(function (passo, i) {
      if (i) conta.appendChild(document.createTextNode(' → '));
      conta.appendChild(elemento('strong', passo));
    });

    $('texto').replaceChildren(
      bloco('Tema central', paragrafos(a.tema)),
      bloco('Forças', paragrafos(a.forcas)),
      bloco('Desafios', paragrafos(a.desafios)),
      bloco('Conselhos para o ano', itens(a.conselhos)),
      bloco('Mensagem final', paragrafos([a.mensagem], 'mensagem'))
    );

    $('anuncio').textContent = 'Seu arcano de 2027 é ' + a.romano + ', ' + a.nome + '.';
  }

  /* ---------- Entrada gradual conforme a rolagem ---------- */
  function animarEntrada() {
    if (observador) observador.disconnect();
    var blocos = resultado.querySelectorAll('.surgir');
    if (menosMovimento.matches || !('IntersectionObserver' in window)) {
      blocos.forEach(function (b) { b.classList.add('visivel'); });
      return;
    }
    observador = new IntersectionObserver(function (entradas) {
      var atraso = 0;
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = (atraso++ * 120) + 'ms';
        e.target.classList.add('visivel');
        observador.unobserve(e.target);
      });
    }, { threshold: 0.05 });
    blocos.forEach(function (b) { observador.observe(b); });
  }

  /* ---------- Envio ---------- */
  form.addEventListener('submit', function (evento) {
    evento.preventDefault(); // sem recarregar a página
    if (!validar()) return;

    var r = calc.calcularArcano(campoDia.value, campoMes.value);
    clearTimeout(temporizador);
    carta.classList.remove('virada');
    preencher(r);
    resultado.hidden = false;
    document.activeElement.blur(); // recolhe o teclado do celular

    resultado.scrollIntoView({ behavior: menosMovimento.matches ? 'auto' : 'smooth', block: 'start' });
    $('nomeArcano').focus({ preventScroll: true });
    animarEntrada();
    // pequena pausa para o verso ser visto antes da virada
    temporizador = setTimeout(function () { carta.classList.add('virada'); }, menosMovimento.matches ? 0 : 550);
  });

  [campoDia, campoMes].forEach(function (campo) {
    campo.addEventListener('input', function () {
      campoDia.setAttribute('aria-invalid', 'false'); // o erro de data envolve os dois
      campoMes.setAttribute('aria-invalid', 'false');
      erro.textContent = '';
    });
  });

  $('outra').addEventListener('click', function () {
    form.reset();
    resultado.hidden = true;
    carta.classList.remove('virada');
    window.scrollTo({ top: 0, behavior: menosMovimento.matches ? 'auto' : 'smooth' });
    campoDia.focus({ preventScroll: true });
  });

  /* ---------- Brasas flutuando no fundo ---------- */
  (function brasas() {
    var canvas = $('brasas'), ctx = canvas.getContext('2d');
    if (!ctx) return;
    var particulas = [], largura = 0, altura = 0, quadro = 0, anterior = 0;

    function nova(y) {
      return {
        x: Math.random() * largura, y: y,
        r: 0.5 + Math.random() * 1.6,
        v: 8 + Math.random() * 18,          // pixels por segundo
        fase: Math.random() * Math.PI * 2,
        cor: Math.random() < 0.65 ? '201,164,92' : '192,26,41'
      };
    }
    function ajustar() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = window.innerWidth; altura = window.innerHeight;
      canvas.width = largura * dpr; canvas.height = altura * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var total = Math.min(60, Math.round(largura / 16) + 10);
      particulas = [];
      for (var i = 0; i < total; i++) particulas.push(nova(Math.random() * altura));
    }
    function desenhar(agora) {
      var dt = Math.min((agora - anterior) / 1000, 0.05); anterior = agora;
      ctx.clearRect(0, 0, largura, altura);
      particulas.forEach(function (p, i) {
        p.y -= p.v * dt; p.fase += dt;
        if (p.y < -5) particulas[i] = nova(altura + 5);
        var brilho = 0.25 + 0.35 * (1 + Math.sin(p.fase * 2)) / 2;
        ctx.fillStyle = 'rgba(' + p.cor + ',' + brilho.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(p.x + Math.sin(p.fase) * 8, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      quadro = requestAnimationFrame(desenhar);
    }
    function atualizar() { // liga/desliga conforme preferência e visibilidade
      cancelAnimationFrame(quadro);
      if (menosMovimento.matches || document.hidden) return;
      anterior = performance.now();
      quadro = requestAnimationFrame(desenhar);
    }
    var espera;
    window.addEventListener('resize', function () {
      if (window.innerWidth === largura) return; // ignora a barra do navegador no celular
      clearTimeout(espera); espera = setTimeout(ajustar, 150);
    });
    document.addEventListener('visibilitychange', atualizar);
    if (menosMovimento.addEventListener) menosMovimento.addEventListener('change', atualizar);
    ajustar(); atualizar();
  })();
})();
