(() => {
  const button=document.getElementById('nav-toggle'), menu=document.getElementById('nav-menu');
  if(!button||!menu)return;
  const links=menu.querySelectorAll('a');
  const path=location.pathname.split('/').pop()||'index.html';
  for(const link of links){
    const active=link.getAttribute('href')===path;
    link.classList.toggle('active',active);
    if(active)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  let mobile;
  function setMenu(open){
    const expanded=mobile&&open;
    button.classList.toggle('active',expanded);
    menu.classList.toggle('active',expanded);
    button.setAttribute('aria-expanded',String(expanded));
    menu.setAttribute('aria-hidden',String(mobile&&!open));
    menu.inert=mobile&&!open;
    document.body.classList.toggle('nav-expanded',expanded);
  }
  function sync(){
    const next=getComputedStyle(button).display!=='none';
    if(next!==mobile){mobile=next;setMenu(false)}
  }
  sync();
  window.addEventListener('resize',sync);
  button.addEventListener('click',()=>setMenu(!menu.classList.contains('active')));
  document.addEventListener('click',e=>{
    if(menu.classList.contains('active')&&!button.contains(e.target)&&(!menu.contains(e.target)||e.target.closest('a')))setMenu(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&menu.classList.contains('active')){setMenu(false);button.focus()}
  });
  const nav=button.closest('nav');
  const scroll=()=>nav?.classList.toggle('scrolled',scrollY>50);
  window.addEventListener('scroll',scroll,{passive:true});scroll();
})();