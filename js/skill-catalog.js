(() => {
  const section=document.querySelector('.skill-index');
  const search=section.querySelector('input');
  const cards=[...section.querySelectorAll('[data-area]')];
  const filters=[...section.querySelectorAll('[data-filter]')];
  const normalize=t=>t.toLowerCase().replace(/[.\s-]/g,'');
  let area='All';
  function update(){
    let count=0;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===area)));
    const query=normalize(search.value);
    cards.forEach(card=>{
      card.hidden=(area!=='All'&&area!==card.dataset.area)||!normalize(card.textContent).includes(query);
      if(!card.hidden)count++;
    });
    section.querySelector('[role=status]').textContent=count?count+(count===1?' category':' categories'):'No matches. Try another keyword or clear filters.';
    section.querySelector('.reset-sk').hidden=area==='All'&&!search.value;
  }
  filters.forEach(btn=>btn.onclick=()=>{area=btn.dataset.filter;update()});
  search.oninput=update;
  section.querySelector('.reset-sk').onclick=()=>{area='All';search.value='';update();search.focus()};
  document.getElementById('current-year').textContent=new Date().getFullYear();
  update();
})();