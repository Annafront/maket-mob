document.getElementById('menu-toggle')
  .addEventListener('click', function () {
    document.body.classList.toggle('nav-open');
  });

document.querySelector('.mobile-overlay')
  .addEventListener('click', function () {
    document.body.classList.remove('nav-open');
  });
