/* ===== módulo: menu-mobile =====
   Abre/fecha o menu no celular. Fecha com Esc, ao clicar em um link,
   ao clicar fora ou ao voltar para a tela grande. */
(function () {
  var botao = document.querySelector('.menu__botao');
  var menu = document.querySelector('.menu');
  if (!botao || !menu) return;

  var telaGrande = window.matchMedia('(min-width: 48em)');

  function definir(aberto) {
    menu.classList.toggle('aberto', aberto);
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  }

  botao.hidden = false;
  menu.setAttribute('data-pronto', '');
  definir(false);

  botao.addEventListener('click', function () {
    definir(botao.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) definir(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && botao.getAttribute('aria-expanded') === 'true') {
      definir(false);
      botao.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.menu, .menu__botao')) definir(false);
  });
  (telaGrande.addEventListener ? telaGrande.addEventListener.bind(telaGrande, 'change') : telaGrande.addListener.bind(telaGrande))(function (e) {
    if (e.matches) definir(false);
  });
})();
