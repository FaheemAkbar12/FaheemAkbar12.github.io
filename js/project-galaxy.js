(() => {
  const host = document.querySelector('#project-galaxy');
  if (!host) return;
  const root = host.attachShadow({mode:'open'});
  const projects = [
    ['Ustaad AI',176,'Learning in Urdu, Sindhi and English. Children can practice letters and math, join live classes and review lesson notes.',
      ['Next.js classroom','Learners choose a lesson or join a Daily video session.'],
      ['Transcript processing','A Next.js API route sends lecture text to a language model for summarization.'],
      ['Student dashboard','Students review the generated notes. MongoDB stores course data and JWT sessions identify users.']],
    ['SahulatAI',137,'Voice-guided civic services for Sindhi, Urdu and English speakers.',
      ['React interface','Citizens describe a request by voice or provide documents.'],
      ['FastAPI and Gemini','The assistant interprets the request and checks document readiness.'],
      ['Local routing','District routing data helps identify the relevant office.']],
    ['Smart SQL',267,'Inspect a SQL query as it passes through seven stages of compilation.',
      ['Lexer and parser','Tokens become a syntax tree. Semantic checks validate references.'],
      ['Intermediate plan','The compiler represents operations as a query plan.'],
      ['Optimizer and generator','Rewrite rules simplify expressions before code generation. The interface displays each stage.']],
    ['RentItOut',29,'A marketplace for renting equipment, sharing rides and reserving seats in Pakistan.',
      ['Web client','Customers browse offers and sign in through Clerk.'],
      ['Express API','Routes verify identity and process reservations. Socket.IO carries messages.'],
      ['MongoDB and Cloudinary','Mongoose models store offers and bookings. Cloudinary handles listing media.']],
    ['Legal Assistant',211,'Research Pakistani law with document retrieval and AI-assisted explanations.',
      ['Web interface','A question or document goes to the Flask server.'],
      ['Text extraction and retrieval','The parser reads uploaded text. Question search ranks relevant local excerpts.'],
      ['Gemini response','The server builds a prompt with available context and returns the answer to the browser.']],
    ['Portfolio',185,'The site you are exploring, built around accessible navigation and interactive projects.',
      ['GitHub Pages','The repository serves static HTML, styles and JavaScript.'],
      ['Browser','HTML provides project cards and CSS adapts the layout to screen size.'],
      ['Project Galaxy','Canvas draws the sky and planets. Native controls expose project details and links.']],
    ['Action Agent',286,'Explore the potential impact of a suggested action before taking it.',
      ['Flutter client','The user supplies content for analysis.'],
      ['Python agents','The backend extracts insights, assesses impact and proposes an action.'],
      ['Simulation dashboard','The interface compares before and after states and shows the workflow log.']],
    ['Java Shop',342,'Browse products and manage a cart in a Java desktop storefront.',
      ['Swing interface','The shopper searches for a product.'],
      ['Catalog and cart','Java objects represent products and track selected items.'],
      ['Purchase view','The interface displays the cart and purchase details.']],
    ['Banking',47,'A first-year Java desktop project for checking balances, transfers and bill payments.',
      ['Desktop interface','Choose a banking operation and enter its details.'],
      ['Account operations','Java logic handles balance inquiries, transfers or bill payments.'],
      ['Result display','The desktop interface presents the operation result.']],
    ['Report Card',153,'A C++ console program that converts subject marks into a student report.',
      ['Console input','Read student details and marks for each subject.'],
      ['Grade calculation','Calculate the percentage, grade and remarks.'],
      ['Formatted output','Print the completed report card in the terminal.']],
    ['Internships',221,'Two independent internship tracks in frontend development and data science.',
      ['Project briefs','Each task starts with its own requirements and input materials.'],
      ['Parallel tracks','Kohaq tasks focus on interfaces. CodeAlpha tasks focus on data analysis.'],
      ['Deliverables','Separate GitHub repositories collect the coursework for each track.']]
  ];
  const cards = [...document.querySelectorAll('.projects-grid .project-card')];
  const sources = [document.querySelector('#ustaad-ai'), ...cards];
  const order = [0,1,2,3,6,4,5,7,8,9,10];
  root.innerHTML = `
  <style>
  *{box-sizing:border-box}
  :host{display:block;position:relative;max-width:1240px;margin:auto;padding:48px 4% 80px;color:#edf8ff;font:16px/1.55 Inter,system-ui,sans-serif;scroll-margin-top:95px}
  h2,h3,p{margin:0}
  h2{text-align:center;text-transform:uppercase;letter-spacing:.055em;color:#42efff;font:700 clamp(24px,4vw,46px) Orbitron,sans-serif;text-shadow:0 0 24px #00eaff40}
  .intro{text-align:center;color:#bfd2ea;margin:10px 0 28px}
  .frame{border:1px solid #327389;border-radius:22px;overflow:hidden;background:#040a1c;box-shadow:0 18px 50px #0005}
  header,nav,.links{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
  header{padding:14px 18px;justify-content:space-between;border-bottom:1px solid #233951;background:#0a1428}
  button,a,select{cursor:pointer;color:inherit;line-height:1.4;font-family:inherit;font-size:14px;font-weight:600;background:#101e35;border:1px solid #38536d;border-radius:9px;padding:11px 14px;min-height:44px;text-decoration:none}
  a{display:inline-flex;align-items:center;justify-content:center}
  :is(button,a,select):hover{border-color:#5ffaff}
  :focus-visible{outline:3px solid #fff;outline-offset:3px}
  [hidden]{display:none!important}
  header span,small{font:600 12px monospace;letter-spacing:.1em;color:#8ccada}
  select{min-width:155px}
  .body{display:grid;grid-template-columns:minmax(0,1fr) 34%;align-items:center}
  .sky{position:relative;isolation:isolate;height:clamp(456px,41vw,545px);touch-action:pan-y;cursor:grab;user-select:none;overflow:hidden}
  .sky:active{cursor:grabbing}
  canvas{display:block;width:100%;height:100%}
  .planet{position:absolute;padding:0;border:0;background:transparent;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;touch-action:pan-y}
  .planet span{position:absolute;left:50%;transform:translateX(-50%);top:calc(50% + var(--r) + 6px);white-space:nowrap;background:#040a1cc9;border-radius:6px;padding:2px 6px;text-shadow:0 1px 3px black}
  .planet[aria-pressed=true] span{color:#66ffff}
  .hint{position:absolute;bottom:10px;left:16px;color:#abc3df;font-size:12px;pointer-events:none}
  aside{margin:20px 20px 20px 0;padding:22px;border:1px solid #2c5a77;background:linear-gradient(145deg,#112741,#081122);border-radius:16px;min-width:0}
  h3{font:700 clamp(20px,2.1vw,29px)/1.3 Orbitron,sans-serif;color:#bafcff;margin:10px 0}
  p{color:#c9d9ec;font-size:15px}
  strong{display:block;font-size:14px;color:#ffda84;margin-top:14px}
  .links{margin:20px 0 12px}
  .links a{flex:auto;padding:9px}
  @media(max-width:880px){.body{display:block}.sky{height:420px}aside{margin:12px}.planet span{font-size:12px}header{padding:12px}}
  @media(max-width:540px){header{justify-content:center}.sky{height:360px}.planet span{font-size:11px}aside{padding:16px}.intro{font-size:14px}nav{width:100%;flex-wrap:nowrap}select{flex:1;min-width:0}}
  
  header{flex-wrap:nowrap;gap:22px}
  nav{display:grid;grid-template-columns:32px minmax(0,1fr) 32px;flex:1;min-width:0}
  nav>button{padding:0;color:#80f6ff}
  .tabs{display:flex;overflow:auto;gap:7px;padding:5px;scrollbar-width:thin;scrollbar-color:#306078 transparent}
  .tabs button{white-space:nowrap}
  .modes{display:flex;gap:6px;padding:4px;border-radius:12px;background:#040c1c;border:1px solid #284763}
  .modes button{border:0;background:transparent;color:#aac5dd}
  header button[aria-pressed=true]{background:#49efff;color:#061625;border-color:#49efff}
  .graph{position:relative;margin:16px;height:440px;border-radius:12px;border:1px solid #234359;background:radial-gradient(#235474 1px,transparent 1px) center/17px 17px,linear-gradient(130deg,#061121,#081528)}
  .graph svg{position:absolute;width:100%;height:100%;inset:0;pointer-events:none}
  .node{position:absolute;transform:translate(-50%,-50%);width:25%;padding:12px 5px;background:linear-gradient(#132744,#091223);min-height:98px;overflow-wrap:anywhere}
  .node svg{position:static;display:block;width:32px;height:32px;margin:0 auto 6px;color:#a4baff}
  .node:nth-of-type(2) svg{color:#84ee9a}
  .node[aria-pressed=true]{border-color:#43faff;box-shadow:0 0 18px #00eaff50,inset 0 0 14px #00eaff20}
  .node[aria-pressed=true] svg{color:#43faff}
  .graph .hint{left:0;right:0;text-align:center}
  @media(max-width:880px){header{flex-direction:column;gap:8px}nav{width:100%}.modes{width:100%}.modes button{flex:1;padding:9px 3px}}
  @media(max-width:620px){.tabs{gap:6px;padding:4px 0;scroll-snap-type:x mandatory}.tabs button{flex:0 0 calc(50% - 3px);padding:6px 2px;white-space:normal;scroll-snap-align:start;font-size:12px;min-width:0;overflow-wrap:anywhere}.links{padding-bottom:38px}.graph{margin:10px;height:446px}.node{width:43%;font-size:12px;min-height:78px;padding:7px 4px}.node svg{width:24px;height:24px}}
  </style>
  <h2>Project Galaxy</h2><p class="intro">Select a planet to explore a project and see how it works.</p>
  <div class="frame"><header><nav aria-label="Projects"><button aria-label="Previous project">‹</button><div class="tabs"></div><button aria-label="Next project">›</button></nav><div class="modes" role="group" aria-label="Project view"><button>Project Galaxy</button><button>Architecture</button></div></header><div class="body">
  <div class="sky"><canvas aria-hidden="true"></canvas><div class="hint">↔ Drag to rotate</div></div>
  <div class="graph" hidden></div><aside><div aria-live="polite"><small></small><h3></h3><p></p><strong>★ National Finalist · Alibaba Hackathon</strong></div>
  
  <div class="links"><a target="_blank" rel="noopener noreferrer">View on GitHub ↗</a><a class="demo" target="_blank" rel="noopener noreferrer">Live Demo ↗</a></div>
  </aside></div></div>`;
  const $ = selector => root.querySelector(selector);
  const sky=$('.sky'), canvas=$('canvas'), ctx=canvas.getContext('2d');
  const tabs=projects.map(([name],i)=>{
    const btn=document.createElement('button');
    btn.textContent=name;btn.onclick=()=>choose(i);$('.tabs').append(btn);return btn;
  });
  let current=0, angle=0, group=-1, planets=[], w,h,background,drag;
  let mode=0;
  const modes=[...root.querySelectorAll('.modes button')],graph=$('.graph');
  const systems={
    0:[['Next.js classroom','Students choose a lesson, enter a live class or review notes in the React interface.'],['Next.js API','The application routes manage learning requests, sessions and transcript processing.'],['MongoDB','Mongoose models store account and course data.'],['AI notes','The notes route sends lecture text to a language model and returns a summary.'],['Daily video','Daily provides the live video classroom for teachers and students.']],
    3:[['Browser','Users browse offers, sign in with Clerk and reserve dates or seats.'],['Node.js API','Express routes verify users, process bookings and coordinate listing updates.'],['MongoDB','Mongoose models and transactions keep listings and reservations consistent.'],['Cloudinary','The backend processes listing media through Cloudinary.'],['Socket.IO','Real-time messages travel between the server and connected clients.']]
  };
  const icons=['M3 4h18v13H3z M1 20h22','M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18','M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0','M6 19a5 5 0 0 1-1-10a7 7 0 0 1 14 1a4.5 4.5 0 0 1 0 9z','M14 2L4 14h7l-1 8 10-13h-7z'];
  let selected=1;
  function diagram(){
    const data=systems[current]||projects[current].slice(3);
    const nodes=data.map(([name,text],i)=>{
      const btn=document.createElement('button');btn.className='node';
      btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6"><path d="'+icons[!systems[current]&&i===2?3:i]+'"/></svg>';
      btn.append(name);
      btn.onclick=()=>{
        selected=i;
        nodes.forEach((node,j)=>node.setAttribute('aria-pressed',String(i===j)));
        $('small').textContent=projects[current][0]+' / '+(i+1)+' of '+data.length;
        $('h3').textContent=name;$('aside p').textContent=text;
      };
      return btn;
    });
    graph.innerHTML='<svg aria-hidden="true"></svg><div class="hint">Select a component for details</div>';
    graph.append(...nodes);nodes[selected].click();layout();
  }
  function layout(){
    if(!mode)return;
    const nodes=[...graph.querySelectorAll('button')],many=nodes.length===5;
    const mobile=matchMedia('(max-width:620px)').matches;
    const points=many?(mobile?[[25,15],[75,15],[75,77],[25,77],[25,46]]:[[16,39],[49,39],[84,17],[84,61],[49,78]]):
      (mobile?[[50,15],[50,46],[50,77]]:[[16,46],[50,46],[84,46]]);
    const w=graph.clientWidth,h=graph.clientHeight;
    nodes.forEach((node,i)=>{node.style.left=points[i][0]+'%';node.style.top=points[i][1]+'%'});
    const svg=graph.querySelector('svg');
    let paths='';
    function line(a,b,vertical=false){
      const [x,y]=points[a].map((n,i)=>n*(i?h:w)/100),[u,v]=points[b].map((n,i)=>n*(i?h:w)/100);
      const dx=Math.sign(u-x),dy=Math.sign(v-y);
      const d=vertical?'M'+x+' '+(y+dy*nodes[a].offsetHeight/2)+' V'+((y+v)/2)+' H'+u+' V'+(v-dy*(nodes[b].offsetHeight/2+3)):
        'M'+(x+dx*nodes[a].offsetWidth/2)+' '+y+' H'+((x+u)/2)+' V'+v+' H'+(u-dx*(nodes[b].offsetWidth/2+3));
      paths+='<path d="'+d+'" fill="none" stroke="#50ebff" stroke-width="2" marker-end="url(#tip)"/>';
    }
    line(0,1,mobile&&!many);line(1,2,mobile);
    if(many){
      if(mobile){
        paths+='<path d="M'+w*.75+' '+(h*.15+nodes[1].offsetHeight/2)+' V'+h*.61+' H'+w*.25+' V'+(h*.77-nodes[3].offsetHeight/2-3)+'" stroke="#50ebff" fill="none" stroke-width="2" marker-end="url(#tip)"/>';
        line(0,4,true);line(1,4);
      }else{line(1,3);line(1,4,true);line(0,4,true)}
    }
    svg.innerHTML='<defs><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill="#50ebff"/></marker></defs>'+paths;
  }
  new ResizeObserver(layout).observe(graph);
  function view(n){
    mode=n;
    modes.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(n===i)));
    sky.hidden=!!n;graph.hidden=!n;
    $('strong').hidden=!!n||current!==0;
    $('h2').textContent=n?'System Architecture Explorer':'Project Galaxy';
    $('.intro').textContent=n?'Explore how my projects work behind the scenes.':'Select a planet to explore a project.';
    if(n)diagram();
    else{
      $('h3').textContent=projects[current][0];$('aside p').textContent=projects[current][2];
      $('small').textContent='PROJECT '+String(current+1).padStart(2,'0')+' / '+projects.length;
      resize();
    }
  }
  modes.forEach((btn,i)=>btn.onclick=()=>view(i));
  function choose(i){
    current=(i+projects.length)%projects.length;
    selected=1;
    tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',String(j===current)));
    const rail=$('.tabs'),active=tabs[current];
    const anchor=matchMedia('(max-width:620px)').matches?tabs[current-current%2]:active;
    rail.scrollLeft+=anchor.getBoundingClientRect().left-rail.getBoundingClientRect().left-(matchMedia('(max-width:620px)').matches?0:(rail.clientWidth-active.offsetWidth)/2);
    const source=sources[order[current]];
    $('.links a').href=source.querySelector('a[href^="https://github.com/"]').href;
    const demo=source.querySelector('.demo-link');
    $('.demo').hidden=!demo;
    if(demo) $('.demo').href=demo.href; else $('.demo').removeAttribute('href');
    view(mode);
    const next=current<5?0:1;
    if(group!==next){
      group=next;angle=0;

      planets.forEach(p=>p.el.remove());
      planets=projects.slice(group?5:0,group?11:5).map(([name,hue],j)=>{
        const id=j+(group?5:0),el=document.createElement('button'),label=document.createElement('span');
        label.textContent=name;el.className='planet';el.append(label);sky.append(el);
        el.onclick=e=>{if(!e.detail || !moved)choose(id)};
        return {id,el,hue,texture:orb(hue,id)};
      });
    }
    planets.forEach(p=>p.el.setAttribute('aria-pressed',String(p.id===current)));
    draw();
  }
  $('nav button').onclick=()=>choose(current-1);
  $('nav>button:last-child').onclick=()=>choose(current+1);
  function surface(size){
    const c=document.createElement('canvas');c.width=c.height=size;return c;
  }
  function orb(hue,id){
    const c=surface(128),g=c.getContext('2d'),img=g.createImageData(128,128);
    const rgb=[0,240,120].map(offset=>Math.min(1,Math.max(0,Math.abs((hue+offset)%360/60-3)-1)));
    for(let j=0;j<128;j++)for(let i=0;i<128;i++){
      const x=(i-63.5)/64,y=(j-63.5)/64,z=Math.sqrt(1-x*x-y*y);
      if(!z)continue;
      const lat=y+x*.3,lon=Math.atan2(x,z);
      let t=0;
      for(let f=1;f<=32;f*=2)t+=Math.sin((lat*16+Math.sin(lon*3+id)*.8)*f+id)*Math.cos(lon*f*(id%2?2:.35))/Math.pow(f,.65);
      const light=Math.max(0,-.56*x-.56*y+.6*z),rim=(1-z)**3;
      const base=(.59+.24*t+Math.random()*.11)*(.14+light);
      const ice=Math.max(0,t-.64)*light*.56;
      const k=(j*128+i)*4;
      rgb.forEach((channel,n)=>img.data[k+n]=255*(base*(.11+channel*.89)+ice+rim*(.35+channel*.55)));
      img.data[k+3]=255;
    }
    g.putImageData(img,0,0);return c;
  }
  function glow(g,x,y,r,color){
    const gradient=g.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,color);gradient.addColorStop(1,'transparent');
    g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2);
  }
  function resize(){
    w=sky.clientWidth;h=sky.clientHeight;if(!w||!h)return;
    const scale=Math.min(devicePixelRatio,2);
    canvas.width=w*scale;canvas.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
    background=surface(canvas.width);background.height=canvas.height;
    const g=background.getContext('2d');g.scale(scale,scale);
    let seed=128;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    for(let i=0;i<340;i++){
      const x=rand()*w,y=h*(.72-.5*x/w+(rand()-.5)*.45);
      glow(g,x,y,rand()*85+10, i%3?'#3658ff12':'#ac46ef1c');
    }
    for(let i=0;i<w*2;i++){
      const x=rand()*w,y=rand()*h;
      g.fillStyle='rgba(200,230,255,'+rand()+')';g.fillRect(x,y,rand()*1.6,1.3);
      if(i%31===0)glow(g,x,y,4,'#a6dcffbb');
    }
    draw();
  }
  function draw(){
    if(!background)return;
    ctx.drawImage(background,0,0,w,h);
    const cx=w*.5,cy=h*.46,rx=w*.36,ry=h*.325;
    ctx.lineWidth=1;ctx.strokeStyle='#69caff55';
    for(const f of [.43,.71,1,1.15]){
      ctx.beginPath();ctx.ellipse(cx,cy,rx*f,ry*f,-.11,0,Math.PI*2);ctx.stroke();
    }
    const r=Math.min(w*.065,37);
    glow(ctx,cx,cy,r*3.5,'#00cfff99');glow(ctx,cx,cy,r*1.7,'#00fffe');
    for(let i=0;i<110;i++){
      const a=i*2.4,ray=r*(1.1+.6*Math.sin(i*12.3)**6);
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+ray*Math.cos(a),cy+ray*Math.sin(a));
      ctx.strokeStyle='#8affff38';ctx.stroke();
    }
    const sun=ctx.createRadialGradient(cx-r*.2,cy-r*.25,0,cx,cy,r);
    sun.addColorStop(0,'#fff');sun.addColorStop(.65,'#51faff');sun.addColorStop(.93,'#04ceee');sun.addColorStop(1,'white');
    ctx.fillStyle=sun;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
    planets.forEach(({id,el,hue,texture},j)=>{
      const a=angle+2.1+j*2*Math.PI/planets.length;
      const u=rx*Math.cos(a),v=ry*Math.sin(a),x=cx+u*.994+v*.11,y=cy+v*.994-u*.11;
      const size=Math.min(34,w*.05)*(1+.15*Math.sin(a))+(id===current?4:0);
      el.style.left=x+'px';el.style.top=y+'px';el.style.setProperty('--r',size+'px');
      const label=el.firstChild,half=label.offsetWidth/2;
      label.style.marginLeft=(Math.min(w-half-3,Math.max(half+3,x))-x)+'px';
      glow(ctx,x,y,size*1.65,'hsla('+hue+',95%,62%,.55)');
      ctx.drawImage(texture,x-size,y-size,size*2,size*2);
      if(id===current){
        ctx.save();ctx.lineWidth=2;ctx.strokeStyle='#64ffff';
        for(let n=0;n<4;n++){ctx.beginPath();ctx.arc(x,y,size+6,n*Math.PI/2+.16,(n+1)*Math.PI/2-.16);ctx.stroke()}
        ctx.restore();
      }
    });
  }
  let moved=false;
  sky.onpointerdown=e=>{moved=false;drag={x:e.clientX,a:angle,id:e.pointerId}};
  sky.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)>5){moved=true;sky.setPointerCapture(e.pointerId)}
    if(moved){angle=drag.a+dx*4/w;draw()}
  };
  sky.onpointerup=sky.onpointercancel=()=>{drag=null};
  const clearControls=document.createElement('style');
  clearControls.textContent='body.exploring-galaxy .ses-tooltip{visibility:hidden!important;pointer-events:none!important}';
  document.head.append(clearControls);
  new IntersectionObserver(([entry])=>document.body.classList.toggle('exploring-galaxy',entry.isIntersecting)).observe(sky.parentElement);
  choose(0);
  new ResizeObserver(resize).observe(sky);
})();

