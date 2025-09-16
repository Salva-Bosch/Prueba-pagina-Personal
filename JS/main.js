// Accesibilidad: toggle del menú en móvil
(function() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  });
})();

// Año dinámico
(function(){
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();


