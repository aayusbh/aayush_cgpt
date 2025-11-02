/* js/script.js
   Interactivity:
   - Mobile menu toggle
   - Smooth scroll for anchor links (prefers-reduced-motion aware)
   - Populate current year in footer
   - Minimal form validation scaffold (if adding forms later)
*/

document.addEventListener('DOMContentLoaded', () => {
  // Current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const primaryMenu = document.getElementById('primary-menu');

  function closeMenu(){
    menuToggle.setAttribute('aria-expanded', 'false');
    primaryMenu.setAttribute('aria-hidden', 'true');
  }
  function openMenu(){
    menuToggle.setAttribute('aria-expanded', 'true');
    primaryMenu.setAttribute('aria-hidden', 'false');
  }

  // Ensure initial state
  if(primaryMenu){
    primaryMenu.setAttribute('aria-hidden', 'true');
  }

  if(menuToggle){
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu(); else openMenu();
    });

    // close menu if clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 767){
        if (!menuToggle.contains(e.target) && !primaryMenu.contains(e.target)){
          closeMenu();
        }
      }
    });
  }

  // Smooth scroll for links with data-scroll
  // Respect user preference for reduced motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollLinks = document.querySelectorAll('a[data-scroll]');

  scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;

      // close mobile menu
      if(window.innerWidth <= 767) closeMenu();

      const top = target.getBoundingClientRect().top + window.pageYOffset - 64; // offset for header
      if(prefersReduced){
        window.scrollTo(0, top);
      } else {
        window.scrollTo({
          top,
          behavior: 'smooth'
        });
      }

      // Update focus for accessibility
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll:true});
    });
  });

  // Minimal form validation scaffold (if you add forms later)
  // Example:
  // const forms = document.querySelectorAll('form[data-validate]');
  // forms.forEach(form => { /* attach listeners, validation */ });

  // Avoid console warnings
  console.debug('Site script loaded');
});
