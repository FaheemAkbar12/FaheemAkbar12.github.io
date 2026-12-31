// Keep native button and link keyboard behavior and stable section anchors.
(() => {
  const nav=document.querySelector('nav.navbar');
  if(nav)nav.setAttribute('aria-label','Main navigation');
  const main=document.getElementById('main-content');
  document.querySelector('.skip-to-main')?.addEventListener('click',()=>main?.focus());
  document.querySelectorAll('a[aria-label] i,button[aria-label] i').forEach(icon=>icon.setAttribute('aria-hidden','true'));
})();