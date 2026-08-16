window.addEventListener('DOMContentLoaded', () => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning!" : hour < 18 ? "Good Afternoon!" : "Good Evening!";
  
  // Pinagsama ang variable at normal na string gamit ang '+'
  alert(greeting + " Welcome! Meet Our Group.");

   const cards = document.querySelectorAll('.my-info, .member-info');

  cards.forEach(card => {
    card.style.cursor = 'pointer';

    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;

      const isOpen = card.classList.contains('active');

      cards.forEach(c => c.classList.remove('active'));

      if (!isOpen) {
        card.classList.add('active');
      }
    });
  });
})