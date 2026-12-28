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
  const panel=guide.parentElement
  panel.id='ask-chulbuli'
  panel.style.cssText='scroll-margin-top:110px;position:relative;z-index:2'
  const avatar=node('img')
  avatar.src='assets/chulbuli.svg'
  avatar.alt='Chulbuli waving'
  avatar.width=106
  avatar.height=112
  avatar.style.cssText='float:left;margin:0 15px 12px 0;max-width:28%;object-fit:contain'
  panel.prepend(avatar)
  guide.style.cssText='display:block;clear:both'
  const greeting=node('p','I’m Chulbuli, Faheem’s portfolio guide. Ask me about his projects, skills or hackathon journey.')
  greeting.style.cssText='color:#c3dfed;margin-bottom:18px'
  guide.before(greeting)
  const form=node('form'),input=node('input'),answer=node('p'),button=node('button','Ask')
  input.placeholder='What AI projects has Faheem built?'
  input.setAttribute('aria-label','Portfolio question')
  input.required=true
  input.maxLength=240
  answer.setAttribute('aria-live','polite')
  const choices=node('div')
  choices.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:12px 0'
  for(const label of ['Who is Chulbuli?','What is Ustaad AI?','Hackathon journey','Other projects','Skills','Contact']){
    const chip=node('button',label)
    chip.type='button'
    chip.style.cssText='background:#16364a;color:#9ff8e6;border:1px solid #39706f;border-radius:24px;font-size:14px;padding:7px 13px;margin:0'
    chip.onclick=()=>{if(!button.disabled){input.value=label;form.requestSubmit()}}
    choices.append(chip)
  }
  answer.style.cssText='color:#e3f8fa;line-height:1.65;margin-top:12px;white-space:pre-line'
  form.append(choices,input,button,answer)
  guide.append(form)
  const facts=[
    'AI projects include SahulatAI for multilingual civic help, Ustaad AI for learning in Urdu, Sindhi and English and a legal research assistant. See Projects for source code.',
    'Faheem works on full-stack web applications, Flutter, Python, security and data science. See Skills for more.',
    'Contact Faheem at faheemakbar.cs@gmail.com. His resume is available from the navigation bar.'
  ]
  facts.push(
    'I’m Chulbuli, the parrot from Ustaad AI. I guide children through English letters, math, Urdu letters and word matching with spoken instructions in Urdu and English. Here I answer questions about Faheem’s work.',
    'Faheem proposed Ustaad AI, built the prototype and pitched it at NASTP in Karachi. It was one of 100 projects selected from 16,000 ideas. His team finished as runners-up at the Alibaba hackathon national final at the Pakistan-China Friendship Center in Islamabad.',
    'Ustaad AI supports learning in Urdu, Sindhi and English. Children practice with Chulbuli and explore interactive stories. Students can join live classes, ask questions and review AI-generated lecture notes.',
    'Faheem Akbar studies computer science at Sukkur IBA University and is based in Karachi, Pakistan. He builds full-stack applications and AI tools for education and public services.',
    'Smart SQL Query Compiler visualizes how SQL becomes an optimized query plan. RentItOut supports rentals, ride sharing and bookings.'
  )
  if(location.hash==='#ask-chulbuli') requestAnimationFrame(()=>panel.scrollIntoView())
  form.onsubmit=async e=>{
    e.preventDefault()
    const q=input.value.trim()
    const index=[/chulbuli|parrot|mascot/i,/hackathon|alibaba|finalist|pitch|award|achievement/i,/usta+a?d|urdu|sindhi/i,/contact|email|resume|hire/i,/skill|stack|technolog/i,/sql|rentitout/i,/project|built|sahulat|legal/i,/who is faheem|university|education|karachi/i].findIndex(pattern=>pattern.test(q))
    if(index>=0){
      answer.textContent='Chulbuli · '+facts[[3,4,5,2,1,7,0,6][index]]+(index===6?' '+facts[7]:'')
      return
    }
    button.disabled=true
    answer.textContent='Looking up portfolio details…'
    let session
    try {
      if(!window.LanguageModel || await LanguageModel.availability()!=='available') throw Error()
      session=await LanguageModel.create()
      answer.textContent='On-device AI · '+await session.prompt('Answer only from these portfolio facts. Say when unknown. '+facts.join(' ')+' Question: '+q)
    } catch {
      answer.textContent=/contact|email|resume|hire/i.test(q)?facts[2]:/skill|stack|language|experience/i.test(q)?facts[1]:/project|ai|built/i.test(q)?facts[0]:'I don’t have that detail yet. Try a topic above or email Faheem at faheemakbar.cs@gmail.com.'
    } finally {session?.destroy();button.disabled=false}
  }
})()
