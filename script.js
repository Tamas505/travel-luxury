document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll a menü linkjeire
  const menuLinks = document.querySelectorAll('a[href^="#"]');
  menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Hero szöveg beúsztatása betöltéskor
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    // egy frame-et várunk, hogy biztosan legyen ideje a browsernek
    requestAnimationFrame(() => {
      heroContent.classList.add('hero-content--visible');
    });
  }

  // Kártyák és ajánlatok scrollra beúsztatása
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    
    revealElements.forEach(el => el.classList.add('reveal--visible'));
  }
});