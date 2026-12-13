// Perguntas frequentes: abre e fecha as respostas
document.querySelectorAll('.faq button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var aberto = btn.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq button').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.hidden = true;
    });
    if (!aberto) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.hidden = false;
    }
  });
});

// Formulários de conta: protótipo, ainda sem servidor
document.querySelectorAll('form[data-prototipo]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var status = form.querySelector('.status');
    if (status) status.textContent = 'Protótipo: o login ainda não está conectado a um servidor.';
  });
});
