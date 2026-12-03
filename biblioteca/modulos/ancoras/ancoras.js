/* ===== módulo: ancoras (opcional) =====
   Marca com aria-current="true" o link do menu cuja seção está em destaque.
   Só precisa deste JS se a página destacar o item ativo do menu. */
(function () {
  var links = document.querySelectorAll('.nav-ancoras a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;

  var mapa = new Map();
  links.forEach(function (a) {
    var alvo = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (alvo) mapa.set(alvo, a);
  });
  if (!mapa.size) return;

  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      mapa.get(e.target).setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' }); // faixa estreita no meio da tela

  mapa.forEach(function (_, alvo) { io.observe(alvo); });
})();
