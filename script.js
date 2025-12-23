const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(r => observer.observe(r));

document.querySelectorAll('.reveal').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(40px)';
  el.style.transition = '1s';
});

document.addEventListener('scroll', () => {
  document.querySelectorAll('.active').forEach(el => {
    el.style.opacity = 1;
    el.style.transform = 'translateY(0)';
  });
});
