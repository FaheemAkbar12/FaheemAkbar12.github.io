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
    card(grid,'Ustaad AI','National runners-up at the Alibaba Hackathon. Our team was one of 100 finalists selected from 16,000 ideas. Chulbuli guides children through letters and math. The platform supports learning in Urdu, Sindhi and English, live classes and AI lecture notes.',base+'UstadAI')
    card(grid,'Smart SQL Query Compiler','Follow a query through seven compiler stages to see how analysis and optimization change it.',base+'Smart-SQL-Query-Compiler')
    const terminal=node('section')
    terminal.id='developer-terminal'
    terminal.setAttribute('aria-label','Developer Terminal')
    main.append(terminal)
    const root=terminal.attachShadow({mode:'open'})
    root.innerHTML=`
    <style>
      :host{display:block;position:relative;max-width:1080px;margin:60px auto 90px;padding:0 16px;scroll-margin-top:105px;color:#edf4ff;font:16px/1.5 Inter,system-ui,sans-serif}
      *{box-sizing:border-box}
      h2{text-align:center;text-transform:uppercase;color:#19f2ff;font:700 clamp(22px,4vw,42px)/1.25 Orbitron,system-ui;letter-spacing:.04em;margin:0}
      p{text-align:center;color:#c0cde1;margin:6px 0 24px}
      .frame{border:1px solid #13eafa;border-radius:20px;background:linear-gradient(125deg,#091426,#040d20);padding:clamp(12px,3vw,32px);box-shadow:0 0 28px #00eaff12;font:clamp(14px,1.5vw,18px)/1.55 Consolas,monospace}
      .window{overflow:hidden;background:#040914;border:1px solid #394659;border-radius:12px;box-shadow:0 8px 24px #0006}
      .bar{background:linear-gradient(#29313f,#1c2532);text-align:center;padding:8px;position:relative;font-size:.86em}
      .bar:before{content:'';position:absolute;left:14px;top:calc(50% - 5px);width:10px;height:10px;border-radius:50%;background:#ff6259;box-shadow:17px 0 #ffbd2e,34px 0 #27ce40}
      .screen{padding:clamp(12px,2vw,22px);height:18em;overflow:auto;scrollbar-color:#355471 transparent;overflow-wrap:anywhere}
      .prompt{color:#6bff4d;white-space:nowrap}
      .prompt:after{content:':~$ ';color:#fff;white-space:pre}
      .entry{margin-bottom:1em;white-space:pre-wrap}
      .line{display:grid;grid-template-columns:3ch minmax(15ch,23ch) 1fr;gap:8px}
      a{color:#40f7ff;text-decoration:none;font-weight:bold}
      a:hover{text-decoration:underline}
      form,.field{display:flex;align-items:center;min-width:0;flex:1}
      input,button{font:inherit;color:inherit;background:transparent}
      input{width:100%;min-width:0;border:0;padding:0;caret-color:#13efff;font-size:max(16px,1em)}
      input:focus{outline:0}
      form:focus-within{box-shadow:0 1px #33e8ff55}
      .field{position:relative}
      .field:has(input:placeholder-shown:not(:focus)):after{content:'';position:absolute;left:0;width:.65em;height:1.18em;background:#00efff;pointer-events:none}
      .keys{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(8px,2vw,26px);margin-top:24px}
      button{border:1px solid #0ff;border-radius:8px;padding:8px 16px;min-height:44px;min-width:13%;cursor:pointer;font-size:.91em}
      button:before{content:'> ';color:#88faff}
      button:hover,button:focus-visible{background:#0e4055}
      :is(a,button):focus-visible{outline:2px solid white;outline-offset:3px}
      @media(max-width:600px){
        .line{grid-template-columns:3ch 1fr;margin-top:6px;gap:0}
        .line span:last-child{grid-column:2;color:#aabed6;font-size:.9em}
        .screen{height:26em}.prompt{font-size:.9em}.keys{margin-top:14px}
        button{padding:7px 10px;flex:auto}.bar{padding-left:54px}
        form{flex-wrap:wrap}.field{min-width:9ch}
      }
    </style>
    <h2>Developer Terminal</h2><p>Type a command to explore my work.</p>
    <div class="frame"><div class="window"><div class="bar">faheem@portfolio:~</div>
    <div class="screen"><div role="log" aria-label="Terminal output"></div>
    <form><label class="prompt" for="command">faheem@portfolio</label><div class="field"><input id="command" placeholder=" " aria-label="Portfolio command" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="100" enterkeyhint="go"></div></form>
    </div></div><div class="keys"></div></div>`
    const screen=root.querySelector('.screen'),log=root.querySelector('[role=log]'),input=root.querySelector('input')
    const history=[]
    let cursor=0
    const featured=[['Ustaad AI','Multilingual learning','UstadAI'],['SahulatAI','Civic services','SahulatAI'],['RentItOut','Rentals & rides','RentItOut-Web-Engineering-Project']]
    function link(text,url){
      const a=node('a',text)
      a.href=url
      return a
    }
    function run(raw,initial=false){
      const cmd=raw.trim().toLowerCase()
      input.value=''
      if(!cmd)return
      if(!initial){history.push(cmd);cursor=history.length}
      const entry=node('div'),prompt=node('span','faheem@portfolio')
      entry.className='entry';prompt.className='prompt'
      entry.append(prompt,cmd,'\n')
      switch(cmd){
        case 'clear':log.replaceChildren();return
        case 'help':entry.append('about · skills · projects · experience · education · cv · contact · whoami · github · clear\nUse ↑ and ↓ for previous commands.');break
        case 'whoami':entry.append('Faheem Akbar · Computer Science Student\nSukkur IBA University');break
        case 'about':entry.append('I’m Faheem Akbar, a computer science student at Sukkur IBA University. I build full-stack applications and multilingual AI tools.');break
        case 'skills':entry.append('Web   React, Next.js, JavaScript, TypeScript, Tailwind CSS\nAPIs  Node.js, Express, Flask, FastAPI, REST, JWT\nAI    Computer vision, text preprocessing, RAG, multi-agent systems\nData  MongoDB, MySQL, SQL, Google Colab\nCode  Python, Java, C, C++\n',link('All skills ↗','skills.html'));break
        case 'experience':entry.append('2024   Web Developer, MyTaxFiler.pk (remote)\n2023–present   CS Society student executive, Sukkur IBA University\n2022–2023   Social Media Manager, Artificial Intelligence Community of Pakistan\n',link('Work history ↗','journey.html#mytaxfiler'));break
        case 'education':entry.append('B.Sc. Computer Science, Sukkur IBA University\nExpected graduation June 2027\n',link('Education and certificates ↗','index.html#education-achievements'));break
        case 'resume':case 'cv':entry.append(link('Open my CV (PDF) ↗','assets/documents/Resume(CV).pdf'));break
        case 'contact':entry.append(link('Contact Faheem ↗','contact.html'),'  ·  ',link('LinkedIn ↗','https://www.linkedin.com/in/iamfaheemakbar/'));break
        case 'github':entry.append(link('github.com/FaheemAkbar12 ↗',base));break
        case 'projects':
          featured.forEach(([title,desc,slug],i)=>{
            const row=node('div');row.className='line'
            row.append(node('span','0'+(i+1)),link(title,base+slug),node('span',desc));entry.append(row)
          })
          if(!initial){
            for(const id of ['livestock','sign-language','text-classification']){
              const title=document.querySelector('#'+id+' .project-title')
              if(title)entry.append(link(title.textContent,'#'+id),'\n')
            }
            entry.append(link('Explore all 14 projects ↑','#project-galaxy'))
          }
          break
        default:entry.append('Unknown command. Type help for available commands.')
      }
      log.append(entry)
      while(log.childElementCount>40)log.firstChild.remove()
      screen.scrollTop=screen.scrollHeight
    }
    root.querySelector('form').onsubmit=e=>{e.preventDefault();run(input.value)}
    input.onkeydown=e=>{
      if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return
      e.preventDefault()
      cursor=Math.min(history.length,Math.max(0,cursor+(e.key==='ArrowUp'?-1:1)))
      input.value=history[cursor]||''
    }
    screen.onclick=e=>{if(!e.target.closest('a')&&!window.getSelection().toString())input.focus({preventScroll:true})}
    for(const cmd of ['help','about','skills','projects','contact']){
      const btn=node('button',cmd)
      btn.onclick=()=>run(cmd)
      root.querySelector('.keys').append(btn)
    }
    run('whoami',true);run('projects',true)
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
  for(const label of ['Who is Chulbuli?','What is Ustaad AI?','Hackathon journey','Final-year project','Machine learning','Experience','Other projects','Skills','Contact']){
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
    'Faheem’s final-year project is Livestock Illness Detection. Other AI projects include SahulatAI for multilingual civic help, Ustaad AI for learning in Urdu, Sindhi and English and a legal research assistant. See Projects for source code.',
    'Faheem builds web applications with JavaScript and Python. His AI work covers computer vision, feature engineering, retrieval-augmented generation and multi-agent systems.',
    'Contact Faheem at faheemakbar.cs@gmail.com. His resume is available from the navigation bar.'
  ]
  facts.push(
    'I’m Chulbuli, the parrot from Ustaad AI. I guide children through English letters, math, Urdu letters and word matching with spoken instructions in Urdu and English. Here I answer questions about Faheem’s work.',
    'Faheem proposed Ustaad AI, led development of the prototype and pitched it at NASTP in Karachi. It was one of 100 projects selected from 16,000 ideas. His team finished as runners-up at the Alibaba hackathon national final at the Pakistan-China Friendship Center in Islamabad.',
    'Ustaad AI supports learning in Urdu, Sindhi and English. Children practice with Chulbuli and explore interactive stories. Students can join live classes, ask questions and review AI-generated lecture notes.',
    'Faheem Akbar studies computer science at Sukkur IBA University and is based in Karachi, Pakistan. He builds full-stack applications and AI tools for education and public services.',
    'Smart SQL Query Compiler visualizes how SQL becomes an optimized query plan. RentItOut supports rentals, ride sharing and bookings.'
  )
  facts.push('Faheem is working on Livestock Illness Detection, a final-year team project using computer vision to study posture and movement in videos of goats, buffalo and cows for signs of lameness.','In 2024, Faheem worked remotely as a web developer at MyTaxFiler.pk. He built responsive interfaces, integrated backend APIs and used Git.')
  if(location.hash==='#ask-chulbuli') requestAnimationFrame(()=>panel.scrollIntoView())
  form.onsubmit=async e=>{
    e.preventDefault()
    const q=input.value.trim()
    if(/sign language|letter recognition|grayscale|greyscale/i.test(q)){answer.textContent='Sign Language Letter Recognition: Faheem compared dense and convolutional networks in Google Colab, testing whether training on 28 × 28 grayscale images transfers to real color photos.';return}
    if(/text classification|preprocessing|sms spam/i.test(q)){answer.textContent='Text Classification Preprocessing Pipeline: Faheem used Python to engineer, encode and scale features from SMS spam and email datasets.';return}
    if(/livestock|final.year|fyp|lameness/i.test(q)){answer.textContent=facts[8];return}
    if(/mytaxfiler|my tax filer|experience|employment|leadership/i.test(q)){answer.textContent=facts[9]+' He also mentors students in the CS Society and managed social media for AICP from 2022 to 2023.';return}
    if(/machine learning|^ml$/i.test(q)){answer.textContent='Faheem compared dense and convolutional networks for sign language recognition in Google Colab. He also built a Python pipeline to prepare SMS spam and email datasets for classification. '+facts[8];return}
    if(/graduat|education|degree/i.test(q)){answer.textContent='Faheem is pursuing a B.Sc. in Computer Science at Sukkur IBA University, with graduation expected in June 2027.';return}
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
