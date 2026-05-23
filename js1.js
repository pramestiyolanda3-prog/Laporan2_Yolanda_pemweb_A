document.addEventListener('DOMContentLoaded', function () {

  const links = document.querySelectorAll('.navbar ul li a');
  const currentPage = window.location.pathname.split('/').pop();

  links.forEach(function (link) {

    const href = link.getAttribute('href').split('/').pop();

    if (href === currentPage) {
      link.classList.add('aktif');
    } else {
      link.classList.remove('aktif');
    }

  });

});