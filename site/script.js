/* Especialista em Seguro de Vida — parte interativa.
   Tudo é aprimoramento: sem JavaScript, a página continua completa e legível. */
(function () {
  'use strict';
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Faixa de páginas do e-book: duplica a lista e faz rolar sozinha (pausa no hover). */
  document.querySelectorAll('[data-marquee]').forEach(function (trilho) {
    if (reduzir) return;
    var faixa = trilho.querySelector('ul');
    if (!faixa) return;
    Array.prototype.slice.call(faixa.children).forEach(function (item) {
      var copia = item.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      var img = copia.querySelector('img');
      if (img) img.alt = '';
      faixa.appendChild(copia);
    });
    trilho.classList.add('anda');
  });

  /* 2. Ampliar as páginas em "Tudo o que está incluído". Sem JS, o link abre a imagem. */
  var dialogo = document.querySelector('[data-ampliada]');
  if (dialogo && typeof dialogo.showModal === 'function') {
    var imgGrande = dialogo.querySelector('img');
    document.querySelectorAll('[data-ampliar]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var mini = link.querySelector('img');
        imgGrande.src = link.getAttribute('href');
        imgGrande.alt = mini ? mini.alt : '';
        dialogo.showModal();
      });
    });
    dialogo.addEventListener('click', function (e) {
      if (e.target === dialogo || e.target.hasAttribute('data-fechar')) dialogo.close();
    });
  }

  /* 3. Botão de compra sem checkout (prévia): destaca o aviso em vez de simular compra. */
  document.querySelectorAll('[data-checkout-pendente]').forEach(function (botao) {
    botao.addEventListener('click', function () {
      var aviso = document.getElementById(botao.getAttribute('aria-describedby'));
      if (!aviso) return;
      aviso.classList.remove('ativo');
      void aviso.offsetWidth;
      aviso.classList.add('ativo');
    });
  });
})();
