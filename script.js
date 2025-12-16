const searchInput = document.getElementById('searchInput');
const jobCards = document.querySelectorAll('.job-card');

searchInput.addEventListener('keyup', () => {
  const keyword = searchInput.value.toLowerCase();
  jobCards.forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(keyword)
      ? 'block'
      : 'none';
  });
});

function hubungiWA() {
  window.open('https://wa.me/6281234567890', '_blank');
}

function toggleDark() {
  document.body.classList.toggle('dark');
}
