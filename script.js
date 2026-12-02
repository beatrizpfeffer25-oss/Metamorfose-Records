// Metamorfose Records — script.js
(function () {
  // Menu mobile
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Animação de entrada ao rolar a página
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  // Formulário de contato: abre o e-mail do visitante já preenchido.
  // (Para envio direto sem abrir o e-mail, troque por Formspree/Formsubmit.)
  var form = document.querySelector('.contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = new FormData(form);
      var assunto = (d.get('assunto') || '').toString().trim() || 'Contato pelo site';
      var corpo =
        'Nome: ' + d.get('nome') + '\n' +
        'E-mail: ' + d.get('email') + '\n\n' +
        d.get('mensagem');
      window.location.href =
        'mailto:contato@produtoramusical.com' +
        '?subject=' + encodeURIComponent(assunto) +
        '&body=' + encodeURIComponent(corpo);
      if (status) status.textContent = 'Abrindo seu aplicativo de e-mail…';
    });
  }
})();
