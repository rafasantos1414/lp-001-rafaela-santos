/* ===== módulo: carrossel =====
   Ativa botões anterior/próximo e pontos em cada [data-carrossel].
   Sem autoplay de propósito (acessibilidade e conversão). */
(function () {
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-carrossel]').forEach(function (raiz) {
    var faixa = raiz.querySelector('.carrossel__faixa');
    var anterior = raiz.querySelector('[data-carrossel-anterior]');
    var proximo = raiz.querySelector('[data-carrossel-proximo]');
    var pontos = raiz.querySelector('.carrossel__pontos');
    if (!faixa || !anterior || !proximo) return;

    var comportamento = reduzir ? 'auto' : 'smooth';
    var paginas = 1;

    function maximo() { return faixa.scrollWidth - faixa.clientWidth; }

    // Largura de um "passo" (item + espaçamento) e quantos itens cabem por vez
    function medidas() {
      var itens = faixa.children;
      var passo = itens.length > 1 ? itens[1].offsetLeft - itens[0].offsetLeft : faixa.clientWidth;
      var gap = parseFloat(getComputedStyle(faixa).columnGap) || 0;
      var porVista = Math.max(1, Math.round((faixa.clientWidth + gap) / passo));
      return { passo: passo, porVista: porVista, total: itens.length };
    }

    function atualizar() {
      var max = maximo();
      anterior.disabled = faixa.scrollLeft <= 1;
      proximo.disabled = faixa.scrollLeft >= max - 1;
      if (pontos) {
        var atual = max <= 0 ? 0 : Math.round((faixa.scrollLeft / max) * (paginas - 1));
        Array.prototype.forEach.call(pontos.children, function (p, i) {
          p.setAttribute('aria-current', i === atual ? 'true' : 'false');
        });
      }
    }

    function montarPontos() {
      if (!pontos) return;
      var m = medidas();
      var n = maximo() <= 1 ? 1 : Math.max(1, Math.ceil(m.total / m.porVista));
      if (n === paginas && pontos.children.length === n) return;
      paginas = n;
      pontos.textContent = '';
      for (var i = 0; i < n; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'carrossel__ponto';
        b.setAttribute('aria-label', 'Ir para o grupo ' + (i + 1) + ' de ' + n);
        b.addEventListener('click', (function (idx) {
          return function () {
            faixa.scrollTo({ left: n === 1 ? 0 : (maximo() * idx) / (n - 1), behavior: comportamento });
          };
        })(i));
        pontos.appendChild(b);
      }
      pontos.hidden = n < 2;
    }

    anterior.addEventListener('click', function () {
      var m = medidas();
      faixa.scrollBy({ left: -m.passo * m.porVista, behavior: comportamento });
    });
    proximo.addEventListener('click', function () {
      var m = medidas();
      faixa.scrollBy({ left: m.passo * m.porVista, behavior: comportamento });
    });

    var pendente = false;
    faixa.addEventListener('scroll', function () {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(function () { pendente = false; atualizar(); });
    }, { passive: true });

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () { montarPontos(); atualizar(); }).observe(faixa);
    } else {
      window.addEventListener('resize', function () { montarPontos(); atualizar(); });
    }

    montarPontos();
    atualizar();
    raiz.setAttribute('data-pronto', '');
  });
})();
