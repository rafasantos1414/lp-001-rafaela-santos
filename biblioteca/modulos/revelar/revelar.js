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
    // Ao terminar, devolve o elemento ao estado normal para que hovers
    // e transições próprios dele não herdem o tempo da animação.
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
