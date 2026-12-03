/* ===== módulo: cta-flutuante =====
   Mostra a barra [data-cta-flutuante] depois de passar por data-mostrar-apos
   e a esconde enquanto data-ocultar-em estiver visível. */
(function () {
  var barra = document.querySelector('[data-cta-flutuante]');
  if (!barra || !('IntersectionObserver' in window)) return;

  var origem = barra.dataset.mostrarApos ? document.querySelector(barra.dataset.mostrarApos) : null;
  var fim = barra.dataset.ocultarEm ? document.querySelector(barra.dataset.ocultarEm) : null;
  var passou = !origem;      // sem origem: aparece desde o início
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
