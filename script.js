const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((el) => observer.observe(el));

const taglineParts = document.querySelectorAll('.tagline-part');
setTimeout(() => taglineParts[0]?.classList.add('is-visible'), 250);
setTimeout(() => taglineParts[1]?.classList.add('is-visible'), 950);
