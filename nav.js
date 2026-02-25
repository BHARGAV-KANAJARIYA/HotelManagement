document.addEventListener('DOMContentLoaded', function () {
  const navs = document.querySelectorAll('#navbar');
  navs.forEach(nav => {
    const toggle = nav.querySelector('.nav-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      nav.classList.toggle('open');
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', function (e) {
    navs.forEach(nav => {
      if (!nav.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  });
});
