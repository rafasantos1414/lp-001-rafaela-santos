/* ==========================================================================
   SCRIPT DA PÁGINA
   Só o que a página usa. Cada bloco é independente: se um falhar, os outros
   continuam, e todo o conteúdo já é visível sem JavaScript.
   ========================================================================== */

/* ===== módulo: revelar =====
   Revela elementos [data-revelar] quando entram na tela (Intersection Observer).
   Entradas escalonadas: elementos de um mesmo [data-revelar-grupo] que
   aparecem juntos entram um após o outro. */
(function () {
  var raiz = document.documentElement;
  raiz.classList.add('js-pronto'); // desliga a falha segura do CSS

  var itens = document.querySelectorAll('[data-revelar]');
  if (!itens.length) return;

  itens.forEach(function (el) {
    if (el.dataset.atraso) el.style.setProperty('--rv-atraso', parseInt(el.dataset.atraso, 10) + 'ms');
  });

  function mostrar(el) {
    el.classList.add('visivel');
    function limpar(e) {
      if (e && (e.target !== el || e.propertyName !== 'opacity')) return;
      el.removeEventListener('transitionend', limpar);
      el.removeAttribute('data-revelar');
      el.style.removeProperty('--rv-i');
      el.style.removeProperty('--rv-atraso');
    }
    el.addEventListener('transitionend', limpar);
  }

  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzir || !('IntersectionObserver' in window)) {
    itens.forEach(function (el) { el.classList.add('visivel'); });
    return;
  }

  var io = new IntersectionObserver(function (entradas) {
    var contagem = new Map();
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      var el = entrada.target;
      var grupo = el.closest('[data-revelar-grupo]');
      if (grupo) {
        var n = contagem.get(grupo) || 0;
        el.style.setProperty('--rv-i', n);
        contagem.set(grupo, n + 1);
      }
      mostrar(el);
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  itens.forEach(function (el) { io.observe(el); });
})();

/* ===== módulo: cta-flutuante =====
   Mostra a barra [data-cta-flutuante] depois de passar por data-mostrar-apos
   e a esconde enquanto algum dos elementos de data-ocultar-em estiver visível. */
(function () {
  var barra = document.querySelector('[data-cta-flutuante]');
  if (!barra || !('IntersectionObserver' in window)) return;

  var origem = barra.dataset.mostrarApos ? document.querySelector(barra.dataset.mostrarApos) : null;
  var fins = barra.dataset.ocultarEm ? document.querySelectorAll(barra.dataset.ocultarEm) : [];
  var passou = !origem;
  var visiveis = new Set();

  function aplicar() {
    barra.classList.toggle('visivel', passou && visiveis.size === 0);
  }

  if (origem) {
    new IntersectionObserver(function (e) {
      var r = e[0];
      passou = !r.isIntersecting && r.boundingClientRect.bottom < 0;
      aplicar();
    }).observe(origem);
  }
  if (fins.length) {
    var ioFim = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target); });
      aplicar();
    });
    fins.forEach(function (el) { ioFim.observe(el); });
  }

  function medir() {
    document.documentElement.style.setProperty('--altura-cta', barra.offsetHeight + 'px');
  }
  document.body.classList.add('tem-cta-flutuante');
  barra.setAttribute('data-pronto', '');
  medir();
  window.addEventListener('resize', medir);
  aplicar();
})();

/* ===== efeito: inclinar mockup =====
   No computador (mouse), o livro do hero acompanha levemente o ponteiro.
   Desligado em telas de toque e para quem prefere menos movimento. */
(function () {
  var area = document.querySelector('[data-inclinar]');
  if (!area) return;
  var hero = area.closest('section') || area;
  var mouse = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!mouse.matches || reduzir.matches) return;

  var corpo = area.querySelector('.livro__corpo');
  if (!corpo) return;
  var pedido = 0;
  var alvoX = 0, alvoY = 0;

  function aplicar() {
    pedido = 0;
    corpo.style.setProperty('--ry', (alvoX * 8).toFixed(2) + 'deg');
    corpo.style.setProperty('--rx', (alvoY * -5).toFixed(2) + 'deg');
  }
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    alvoX = (e.clientX - r.left) / r.width - 0.5;
    alvoY = (e.clientY - r.top) / r.height - 0.5;
    if (!pedido) pedido = requestAnimationFrame(aplicar);
  });
  hero.addEventListener('pointerleave', function () {
    alvoX = 0; alvoY = 0;
    if (!pedido) pedido = requestAnimationFrame(aplicar);
  });
})();

/* ===== efeito: vitrine de capítulos =====
   Na seção "O que você aprende" (computador), a página exibida ao lado
   acompanha o bloco que está no centro da tela. Sem JS, mostra o bloco 1. */
(function () {
  var secao = document.querySelector('.aprende');
  if (!secao || !('IntersectionObserver' in window)) return;
  var blocos = secao.querySelectorAll('.bloco[data-bloco]');
  var imagens = secao.querySelectorAll('.vitrine__img');
  var numero = secao.querySelector('[data-vitrine-num]');
  if (!blocos.length || !imagens.length) return;

  secao.classList.add('tem-vitrine');

  function ativar(id) {
    blocos.forEach(function (b) { b.classList.toggle('ativo', b.dataset.bloco === id); });
    imagens.forEach(function (img) { img.classList.toggle('ativa', img.dataset.bloco === id); });
    if (numero) numero.textContent = ('0' + id).slice(-2);
  }
  ativar('1');

  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) { if (e.isIntersecting) ativar(e.target.dataset.bloco); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  blocos.forEach(function (b) { io.observe(b); });
})();

/* ===== efeito: folheio de páginas =====
   Setas e contador para o trilho de páginas de exemplo. As páginas seguintes
   ficam levemente inclinadas (leque). Sem JS, o trilho continua rolável. */
(function () {
  var trilho = document.querySelector('[data-folheio]');
  if (!trilho) return;
  var paginas = Array.prototype.slice.call(trilho.children);
  var controles = document.querySelector('[data-folheio-controles]');
  var ant = document.querySelector('[data-folheio-ant]');
  var prox = document.querySelector('[data-folheio-prox]');
  var num = document.querySelector('[data-folheio-num]');
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (controles) controles.hidden = false;

  var pedido = 0;
  function atualizar() {
    pedido = 0;
    var base = paginas[0].offsetLeft;
    var passo = paginas.length > 1 ? paginas[1].offsetLeft - paginas[0].offsetLeft : 1;
    var atual = Math.round(trilho.scrollLeft / passo);
    var fim = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 2;
    if (fim) atual = paginas.length - 1;
    paginas.forEach(function (li, i) {
      var p = Math.min(Math.max((li.offsetLeft - base - trilho.scrollLeft) / passo, 0), 3.5);
      li.style.setProperty('--p', p.toFixed(2));
    });
    if (num) num.textContent = atual + 1;
    if (ant) ant.disabled = trilho.scrollLeft <= 2;
    if (prox) prox.disabled = fim;
  }
  function agendar() { if (!pedido) pedido = requestAnimationFrame(atualizar); }
  function mover(dir) {
    var passo = paginas.length > 1 ? paginas[1].offsetLeft - paginas[0].offsetLeft : 200;
    trilho.scrollBy({ left: dir * passo, behavior: reduzir.matches ? 'auto' : 'smooth' });
  }
  trilho.addEventListener('scroll', agendar, { passive: true });
  window.addEventListener('resize', agendar);
  if (ant) ant.addEventListener('click', function () { mover(-1); });
  if (prox) prox.addEventListener('click', function () { mover(1); });
  trilho.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); }
  });
  atualizar();
})();

/* ===== prévia: botão de compra sem link =====
   Enquanto o checkout não for integrado, o botão só destaca o aviso. */
(function () {
  var botao = document.querySelector('[data-checkout-pendente]');
  var nota = document.querySelector('[data-nota-previa]');
  if (!botao || !nota) return;
  botao.addEventListener('click', function () {
    nota.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 400 });
  });
})();
