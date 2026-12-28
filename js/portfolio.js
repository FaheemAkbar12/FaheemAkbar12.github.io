(() => {
  const main=document.querySelector('main')
  const page=location.pathname.split('/').pop().replace('.html','')||'index'
  function node(tag,text){
    const n=document.createElement(tag)
    if(text) n.textContent=text
    return n
  }
  function section(title){
    const s=node('section')
    s.className='deck'
    s.append(node('h2',title))
    const grid=node('div')
    grid.className='tiles'
    s.append(grid)
    main.append(s)
    return grid
  }
  function card(grid,title,detail,url){
    const article=node('article')
    article.append(node('strong',title),node('p',detail))
    if(url && /^https:\/\//i.test(url)){
      const link=node('a','View details ↗')
      link.href=url
      article.append(link)
    }
    grid.append(article)
  }
  if(page==='projects'){
    const grid=section('Project notes')
    const base='https://github.com/FaheemAkbar12/'
    card(grid,'SahulatAI','Public services in Pakistan can be hard to navigate across languages. This voice-first assistant supports Sindhi, Urdu and English.',base+'SahulatAI')
    card(grid,'Ustaad AI','Alibaba hackathon national finalist · 100 projects selected from 16,000 ideas. Chulbuli guides children through letters and math. The platform supports learning in Urdu, Sindhi and English, live classes and AI lecture notes.',base+'UstadAI')
    card(grid,'Smart SQL Query Compiler','Follow a query through seven compiler stages to see how analysis and optimization change it.',base+'Smart-SQL-Query-Compiler')
    fetch('https://api.github.com/users/FaheemAkbar12/repos?sort=pushed&per_page=6').then(r=>r.json()).then(repos=>{
      if(!Array.isArray(repos)||!repos.length) return
      const feed=section('Recently updated on GitHub')
      repos.forEach(r=>card(feed,r.name,[r.language,r.stargazers_count+' stars',r.pushed_at.slice(0,10)].filter(Boolean).join(' · '),r.html_url))
    }).catch(()=>{})
  }
  if(page!=='index') return
  const guide=section('Ask about my work')
  const form=node('form'),input=node('input'),answer=node('p'),button=node('button','Ask')
  input.placeholder='What AI projects has Faheem built?'
  input.setAttribute('aria-label','Portfolio question')
  input.required=true
  input.maxLength=240
  answer.setAttribute('aria-live','polite')
  form.append(input,button,answer)
  guide.append(form)
  const facts=[
    'AI projects include SahulatAI for multilingual civic help, Ustaad AI for learning in Urdu, Sindhi and English and a legal research assistant. See Projects for source code.',
    'Faheem works on full-stack web applications, Flutter, Python, security and data science. See Skills for more.',
    'Contact Faheem at faheemakbar.cs@gmail.com. His resume is available from the navigation bar.'
  ]
  form.onsubmit=async e=>{
    e.preventDefault()
    const q=input.value.trim()
    button.disabled=true
    answer.textContent='Looking up portfolio details…'
    let session
    try {
      if(!window.LanguageModel || await LanguageModel.availability()!=='available') throw Error()
      session=await LanguageModel.create()
      answer.textContent='On-device AI · '+await session.prompt('Answer only from these portfolio facts. Say when unknown. '+facts.join(' ')+' Question: '+q)
    } catch {
      answer.textContent=/contact|email|resume|hire/i.test(q)?facts[2]:/skill|stack|language|experience/i.test(q)?facts[1]:/project|ai|built/i.test(q)?facts[0]:facts.join(' ')
    } finally {session?.destroy();button.disabled=false}
  }
})()
