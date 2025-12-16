// Efek navbar saat scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
document.querySelectorAll('.dropdown > a').forEach(menu => {
  menu.addEventListener('click', e => {
    e.preventDefault();
    menu.nextElementSibling.classList.toggle('show');
  });
});

