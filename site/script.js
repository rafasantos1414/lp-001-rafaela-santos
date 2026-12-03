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
   e a esconde enquanto data-ocultar-em estiver visível. */
(function () {
  var barra = document.querySelector('[data-cta-flutuante]');
  if (!barra || !('IntersectionObserver' in window)) return;

  var origem = barra.dataset.mostrarApos ? document.querySelector(barra.dataset.mostrarApos) : null;
  var fim = barra.dataset.ocultarEm ? document.querySelector(barra.dataset.ocultarEm) : null;
  var passou = !origem;
  var noFim = false;

  function aplicar() {
    barra.classList.toggle('visivel', passou && !noFim);
  }

  if (origem) {
    new IntersectionObserver(function (e) {
      var r = e[0];
      passou = !r.isIntersecting && r.boundingClientRect.bottom < 0;
      aplicar();
    }).observe(origem);
  }
  if (fim) {
    new IntersectionObserver(function (e) {
      noFim = e[0].isIntersecting;
      aplicar();
    }).observe(fim);
  }

  function medir() {
    document.documentElement.style.setProperty('--altura-cta', barra.offsetHeight + 'px');
  }
  var mobile = barra.classList.contains('cta-flutuante--mobile');
  document.body.classList.add('tem-cta-flutuante');
  if (mobile) document.body.classList.add('tem-cta-flutuante--mobile');
  medir();
  window.addEventListener('resize', medir);

  barra.setAttribute('data-pronto', '');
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
