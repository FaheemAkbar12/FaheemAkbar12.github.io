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
    ['Livestock',347,'Livestock Illness Detection is my ongoing final-year project. Our team is studying signs of lameness in goats, buffalo and cows.',
      ['Animal video','The proposed workflow starts with footage of animals moving. Our team is also collecting illness images with veterinary support.'],
      ['Posture and gait','We are exploring how computer vision can identify changes in posture and movement across frames.'],
      ['Lameness flag','The goal is to highlight potential signs of lameness for review. The system is still in development.']],
    ['Sign Language',40,'Sign Language Letter Recognition compares two network designs and tests how well training transfers to real photographs.',
      ['Training images','The experiments use 28 × 28 grayscale images of signed letters.'],
      ['Model comparison','I compared dense and convolutional neural networks in Google Colab.'],
      ['Color photos','The test asks whether a model trained on grayscale examples can recognize letters in real color photos.']],
    ['Text Pipeline',155,'Text Classification Preprocessing Pipeline prepares SMS spam and email data for classification in Python.',
      ['Message datasets','The pipeline takes text from SMS spam and email datasets.'],
      ['Feature engineering','Derive useful features from the messages and encode them numerically.'],
      ['Scaling','Scale the numerical features to prepare comparable inputs for classification.']],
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
      ['Kohaq frontend','Build web interfaces with HTML and frontend styling.'],
      ['CodeAlpha data science','The separate data science track uses Python to classify Iris flowers with a K-nearest neighbors model.'],
      ['Deliverables','Separate GitHub repositories collect the coursework for each track.']]
  ];
  const cards = [...document.querySelectorAll('.projects-grid .project-card')];
  const sources = [document.querySelector('#ustaad-ai'), ...cards];
  const order = [0,1,2,3,9,5,6,7,4,8,10,11,12,13];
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
  .marks{display:flex;align-items:center;justify-content:center;gap:6px;margin:0 auto 7px}
  .marks img{width:34px;height:34px;object-fit:contain}
  .marks :is(.flask,.github,.daily){filter:brightness(0) invert(1)}
  .marks .socket{filter:invert(1)}.marks .next{background:white;border-radius:50%;padding:1px}
  .marks :is(.cloud,.nodejs,.java){filter:brightness(1.45)}
  aside .marks{justify-content:flex-start;margin-bottom:14px}
  aside .marks img{width:42px;height:42px}
  .node[aria-pressed=true]{border-color:#43faff;box-shadow:0 0 18px #00eaff50,inset 0 0 14px #00eaff20}
  .graph .hint{left:0;right:0;text-align:center}
  @media(max-width:880px){header{flex-direction:column;gap:8px}nav{width:100%}.modes{width:100%}.modes button{flex:1;padding:9px 3px}}
  @media(max-width:620px){.tabs{gap:6px;padding:4px 0;scroll-snap-type:x mandatory}.tabs button{flex:0 0 calc(50% - 3px);padding:6px 2px;white-space:normal;scroll-snap-align:start;font-size:12px;min-width:0;overflow-wrap:anywhere}.links{padding-bottom:38px}.graph{margin:10px;height:446px}.node{width:43%;font-size:12px;min-height:78px;padding:7px 4px}.node .marks img{width:26px;height:26px}}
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
    0:[['Next.js classroom','Students choose a lesson, enter a live class or review notes in the React interface.'],['Next.js API','The application routes manage learning requests, sessions and transcript processing.'],['MongoDB','Mongoose models store account and course data.'],['Gemini chat','The chat API uses Gemini to answer questions from learners.'],['Daily video','Daily provides the live video classroom for teachers and students.']],
    3:[['JavaScript client','Users browse offers, sign in with Clerk and reserve dates or seats.'],['Node.js API','Express routes verify users, process bookings and coordinate listing updates.'],['MongoDB','Mongoose models and transactions keep listings and reservations consistent.'],['Cloudinary','The backend processes listing media through Cloudinary.'],['Socket.IO','Real-time messages travel between the server and connected clients.']]
  };
  // SVG marks from Iconify Logos (gilbarbara/logos) and Simple Icons (Flask), CC0.
  // The marks belong to their respective owners. Keep image data local.
  const brands={"next":["Next.js","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"SVGrDou6dwg\" x1=\"55.633%\" x2=\"83.228%\" y1=\"56.385%\" y2=\"96.08%\"><stop offset=\"0%\" stop-color=\"#fff\"/><stop offset=\"100%\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"SVG9onTObtB\" x1=\"50%\" x2=\"49.953%\" y1=\"0%\" y2=\"73.438%\"><stop offset=\"0%\" stop-color=\"#fff\"/><stop offset=\"100%\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient><circle id=\"SVGN5eQqeMK\" cx=\"128\" cy=\"128\" r=\"128\"/></defs><mask id=\"SVGMX2wGdvm\" fill=\"#fff\"><use href=\"#SVGN5eQqeMK\"/></mask><g mask=\"url(#SVGMX2wGdvm)\"><circle cx=\"128\" cy=\"128\" r=\"128\"/><path fill=\"url(#SVGrDou6dwg)\" d=\"M212.634 224.028L98.335 76.8H76.8v102.357h17.228V98.68L199.11 234.446a128 128 0 0 0 13.524-10.418\"/><path fill=\"url(#SVG9onTObtB)\" d=\"M163.556 76.8h17.067v102.4h-17.067z\"/></g></svg>"],"react":["React","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 228\"><path fill=\"#00d8ff\" d=\"M210.483 73.824a172 172 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621c6.238-30.281 2.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254 19.526a171 171 0 0 0-6.375 5.848a156 156 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233C50.33 10.957 46.379 33.89 51.995 62.588a171 171 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a146 146 0 0 0 6.921 2.165a168 168 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266c13.744 7.926 36.812-.22 59.273-19.855a146 146 0 0 0 5.342-4.923a168 168 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586c13.731-7.949 18.194-32.003 12.4-61.268a145 145 0 0 0-1.535-6.842c1.62-.48 3.21-.974 4.76-1.488c29.348-9.723 48.443-25.443 48.443-41.52c0-15.417-17.868-30.326-45.517-39.844m-6.365 70.984q-2.102.694-4.3 1.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11 9.31-21.767 12.459-31.957c2.619.758 5.16 1.557 7.61 2.4c23.69 8.156 38.14 20.213 38.14 29.504c0 9.896-15.606 22.743-40.946 31.14m-10.514 20.834c2.562 12.94 2.927 24.64 1.23 33.787c-1.524 8.219-4.59 13.698-8.382 15.893c-8.067 4.67-25.32-1.4-43.927-17.412a157 157 0 0 1-6.437-5.87c7.214-7.889 14.423-17.06 21.459-27.246c12.376-1.098 24.068-2.894 34.671-5.345q.785 3.162 1.386 6.193M87.276 214.515c-7.882 2.783-14.16 2.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a157 157 0 0 1 1.869-8.499c10.486 2.32 22.093 3.988 34.498 4.994c7.084 9.967 14.501 19.128 21.976 27.15a135 135 0 0 1-4.877 4.492c-9.933 8.682-19.886 14.842-28.658 17.94M50.35 144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322 13.897-21.212 37.076-29.293c2.813-.98 5.757-1.905 8.812-2.773c3.204 10.42 7.406 21.315 12.477 32.332c-5.137 11.18-9.399 22.249-12.634 32.792a135 135 0 0 1-6.318-1.979m12.378-84.26c-4.811-24.587-1.616-43.134 6.425-47.789c8.564-4.958 27.502 2.111 47.463 19.835a144 144 0 0 1 3.841 3.545c-7.438 7.987-14.787 17.08-21.808 26.988c-12.04 1.116-23.565 2.908-34.161 5.309a160 160 0 0 1-1.76-7.887m110.427 27.268a348 348 0 0 0-7.785-12.803c8.168 1.033 15.994 2.404 23.343 4.08c-2.206 7.072-4.956 14.465-8.193 22.045a381 381 0 0 0-7.365-13.322m-45.032-43.861c5.044 5.465 10.096 11.566 15.065 18.186a322 322 0 0 0-30.257-.006c4.974-6.559 10.069-12.652 15.192-18.18M82.802 87.83a323 323 0 0 0-7.227 13.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634 15.093-2.97 23.209-3.984a322 322 0 0 0-7.848 12.897m8.081 65.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3 5.045-14.885 8.298-22.6a321 321 0 0 0 7.257 13.246c2.594 4.48 5.28 8.868 8.038 13.147m37.542 31.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192 9.899.29 14.978.29c5.218 0 10.376-.117 15.453-.343c-4.985 6.774-10.018 12.97-15.028 18.486m52.198-57.817c3.422 7.8 6.306 15.345 8.596 22.52c-7.422 1.694-15.436 3.058-23.88 4.071a382 382 0 0 0 7.859-13.026a347 347 0 0 0 7.425-13.565m-16.898 8.101a359 359 0 0 1-12.281 19.815a329 329 0 0 1-23.444.823c-7.967 0-15.716-.248-23.178-.732a310 310 0 0 1-12.513-19.846h.001a307 307 0 0 1-10.923-20.627a310 310 0 0 1 10.89-20.637l-.001.001a307 307 0 0 1 12.413-19.761c7.613-.576 15.42-.876 23.31-.876H128c7.926 0 15.743.303 23.354.883a329 329 0 0 1 12.335 19.695a359 359 0 0 1 11.036 20.54a330 330 0 0 1-11 20.722m22.56-122.124c8.572 4.944 11.906 24.881 6.52 51.026q-.518 2.504-1.15 5.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a161 161 0 0 1 5.888-5.4c18.9-16.447 36.564-22.941 44.612-18.3M128 90.808c12.625 0 22.86 10.235 22.86 22.86s-10.235 22.86-22.86 22.86s-22.86-10.235-22.86-22.86s10.235-22.86 22.86-22.86\"/></svg>"],"mongo":["MongoDB","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 549\"><path fill=\"#01ec64\" d=\"M175.622 61.108C152.612 33.807 132.797 6.078 128.749.32a1.03 1.03 0 0 0-1.492 0c-4.048 5.759-23.863 33.487-46.874 60.788c-197.507 251.896 31.108 421.89 31.108 421.89l1.917 1.28c1.704 26.234 5.966 63.988 5.966 63.988h17.045s4.26-37.54 5.965-63.987l1.918-1.494c.213.214 228.828-169.78 31.32-421.677m-47.726 418.05s-10.227-8.744-12.997-13.222v-.428l12.358-274.292c0-.853 1.279-.853 1.279 0l12.357 274.292v.428c-2.77 4.478-12.997 13.223-12.997 13.223\"/></svg>"],"gemini":["Google Gemini","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><defs><filter id=\"SVGqoIxVV2h\" width=\"39.274\" height=\"43.217\" x=\"-19.824\" y=\"13.152\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"2.46\"/></filter><filter id=\"SVGOahAkcjC\" width=\"84.868\" height=\"85.688\" x=\"-15.001\" y=\"-40.257\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"11.891\"/></filter><filter id=\"SVGyT4fLePl\" width=\"79.454\" height=\"90.917\" x=\"-20.776\" y=\"11.927\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"10.109\"/></filter><filter id=\"SVGonSETbRF\" width=\"79.731\" height=\"81.505\" x=\"-19.845\" y=\"15.459\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"10.109\"/></filter><filter id=\"SVGSN7ofz6B\" width=\"75.117\" height=\"73.758\" x=\"29.832\" y=\"-11.552\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"9.606\"/></filter><filter id=\"SVGHvbpPvOn\" width=\"78.135\" height=\"78.758\" x=\"-38.583\" y=\"-16.253\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"8.706\"/></filter><filter id=\"SVG7JmfweRd\" width=\"78.877\" height=\"77.539\" x=\"8.107\" y=\"-5.966\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"7.775\"/></filter><filter id=\"SVGgGkiybCN\" width=\"56.272\" height=\"51.81\" x=\"13.587\" y=\"-18.488\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"6.957\"/></filter><filter id=\"SVGxEY6lcrm\" width=\"70.856\" height=\"69.306\" x=\"-15.526\" y=\"-31.297\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"5.876\"/></filter><filter id=\"SVGMZLCp0yD\" width=\"55.502\" height=\"51.571\" x=\"-14.168\" y=\"20.964\" color-interpolation-filters=\"sRGB\" filterUnits=\"userSpaceOnUse\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feBlend in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/><feGaussianBlur result=\"effect1_foregroundBlur_10859_4895\" stdDeviation=\"7.273\"/></filter><linearGradient id=\"SVG1oAMmOOu\" x1=\"18.447\" x2=\"52.153\" y1=\"43.42\" y2=\"15.004\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#4893fc\"/><stop offset=\".27\" stop-color=\"#4893fc\"/><stop offset=\".777\" stop-color=\"#969dff\"/><stop offset=\"1\" stop-color=\"#bd99fe\"/></linearGradient></defs><path fill=\"#fff\" d=\"M228.265 114.441c-19.721-8.49-36.974-20.134-51.776-34.927c-14.792-14.789-26.436-32.056-34.93-51.779a154 154 0 0 1-7.884-23.295A5.86 5.86 0 0 0 127.999 0a5.86 5.86 0 0 0-5.674 4.44a154 154 0 0 1-7.882 23.295c-8.494 19.723-20.141 36.99-34.929 51.779c-14.794 14.793-32.058 26.437-51.779 34.927a154 154 0 0 1-23.297 7.889A5.855 5.855 0 0 0 0 127.999a5.86 5.86 0 0 0 4.438 5.678a154 154 0 0 1 23.297 7.886c19.721 8.49 36.978 20.139 51.779 34.93c14.795 14.789 26.435 32.055 34.929 51.774a154 154 0 0 1 7.882 23.297a5.854 5.854 0 0 0 5.674 4.436a5.85 5.85 0 0 0 5.676-4.436a154 154 0 0 1 7.884-23.297q12.742-29.58 34.93-51.774c14.793-14.791 32.055-26.44 51.776-34.93a154 154 0 0 1 23.297-7.886a5.86 5.86 0 0 0 4.438-5.678a5.855 5.855 0 0 0-4.438-5.669a154.4 154.4 0 0 1-23.297-7.889\"/><g filter=\"url(#SVGqoIxVV2h)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"14.407\" cy=\"16.95\" fill=\"#ffe432\" rx=\"14.407\" ry=\"16.95\" transform=\"rotate(19.552 -44.576 -16.496)\"/></g><g filter=\"url(#SVGOahAkcjC)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"27.433\" cy=\"2.587\" fill=\"#fc413d\" rx=\"18.652\" ry=\"19.062\"/></g><g filter=\"url(#SVGyT4fLePl)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"18.951\" cy=\"57.386\" fill=\"#00b95c\" rx=\"19.493\" ry=\"25.253\" transform=\"rotate(-2.799 18.951 57.386)\"/></g><g filter=\"url(#SVGyT4fLePl)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"18.951\" cy=\"57.386\" fill=\"#00b95c\" rx=\"19.493\" ry=\"25.253\" transform=\"rotate(-2.799 18.951 57.386)\"/></g><g filter=\"url(#SVGonSETbRF)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"20.02\" cy=\"56.211\" fill=\"#00b95c\" rx=\"19.107\" ry=\"21.035\" transform=\"rotate(-31.318 20.02 56.211)\"/></g><g filter=\"url(#SVGSN7ofz6B)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"67.391\" cy=\"25.327\" fill=\"#3186ff\" rx=\"18.346\" ry=\"17.667\"/></g><g filter=\"url(#SVGHvbpPvOn)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"21.222\" cy=\"22.384\" fill=\"#fbbc04\" rx=\"21.222\" ry=\"22.384\" transform=\"rotate(37.252 9.752 -8.009)\"/></g><g filter=\"url(#SVG7JmfweRd)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"24.469\" cy=\"22.604\" fill=\"#3186ff\" rx=\"24.469\" ry=\"22.604\" transform=\"rotate(34.51 19.587 64.852)\"/></g><g filter=\"url(#SVGgGkiybCN)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><path fill=\"#749bff\" d=\"M54.984-2.336c2.833 3.852-.808 11.34-8.131 16.727s-15.557 6.631-18.39 2.78c-2.833-3.853.807-11.342 8.13-16.728s15.558-6.631 18.39-2.78\"/></g><g filter=\"url(#SVGxEY6lcrm)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"19.902\" cy=\"3.356\" fill=\"#fc413d\" rx=\"27.971\" ry=\"17.388\" transform=\"rotate(-42.848 19.902 3.356)\"/></g><g filter=\"url(#SVGMZLCp0yD)\" mask=\"url(#SVGWpw6Gcvj)\" transform=\"translate(-.101 -.049)scale(3.9436)\"><ellipse cx=\"13.583\" cy=\"46.75\" fill=\"#ffee48\" rx=\"14.989\" ry=\"8.717\" transform=\"rotate(35.592 13.583 46.75)\"/></g><mask id=\"SVGWpw6Gcvj\" width=\"65\" height=\"65\" x=\"0\" y=\"0\" maskUnits=\"userSpaceOnUse\" style=\"mask-type:alpha\"><path d=\"M32.447 0c.68 0 1.273.465 1.439 1.125a39 39 0 0 0 1.999 5.905q3.23 7.5 8.854 13.125q5.627 5.626 13.125 8.855a39 39 0 0 0 5.906 1.999c.66.166 1.124.758 1.124 1.438s-.464 1.273-1.125 1.439a39 39 0 0 0-5.905 1.999q-7.5 3.23-13.125 8.854q-5.625 5.627-8.854 13.125a39 39 0 0 0-2 5.906a1.485 1.485 0 0 1-1.438 1.124c-.68 0-1.272-.464-1.438-1.125a39 39 0 0 0-2-5.905q-3.227-7.5-8.854-13.125q-5.625-5.625-13.125-8.854a39 39 0 0 0-5.905-2A1.485 1.485 0 0 1 0 32.448c0-.68.465-1.272 1.125-1.438a39 39 0 0 0 5.905-2q7.5-3.228 13.125-8.854q5.626-5.624 8.855-13.125a39 39 0 0 0 1.999-5.905A1.485 1.485 0 0 1 32.447 0\"/><path fill=\"url(#SVG1oAMmOOu)\" d=\"M32.447 0c.68 0 1.273.465 1.439 1.125a39 39 0 0 0 1.999 5.905q3.23 7.5 8.854 13.125q5.627 5.626 13.125 8.855a39 39 0 0 0 5.906 1.999c.66.166 1.124.758 1.124 1.438s-.464 1.273-1.125 1.439a39 39 0 0 0-5.905 1.999q-7.5 3.23-13.125 8.854q-5.625 5.627-8.854 13.125a39 39 0 0 0-2 5.906a1.485 1.485 0 0 1-1.438 1.124c-.68 0-1.272-.464-1.438-1.125a39 39 0 0 0-2-5.905q-3.227-7.5-8.854-13.125q-5.625-5.625-13.125-8.854a39 39 0 0 0-5.905-2A1.485 1.485 0 0 1 0 32.448c0-.68.465-1.272 1.125-1.438a39 39 0 0 0 5.905-2q7.5-3.228 13.125-8.854q5.626-5.624 8.855-13.125a39 39 0 0 0 1.999-5.905A1.485 1.485 0 0 1 32.447 0\"/></mask></svg>"],"daily":["Daily","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 301\"><path d=\"M0 300.931V217.94L108.451 0H256v83.029L147.603 300.931z\"/></svg>"],"fast":["FastAPI","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><path fill=\"#009688\" d=\"M128 0C57.33 0 0 57.33 0 128s57.33 128 128 128s128-57.33 128-128S198.67 0 128 0m-6.67 230.605v-80.288H76.699l64.128-124.922v80.288h42.966z\"/></svg>"],"firebase":["Firebase","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 322\"><path fill=\"#ff9100\" d=\"M80.18 312.295c13.455 5.414 28.05 8.628 43.376 9.163a127.5 127.5 0 0 0 58.098-11.71c-21.145-8.307-40.294-20.455-56.638-35.56c-10.594 16.963-26.263 30.36-44.835 38.107\"/><path fill=\"#ffc400\" d=\"M125.013 274.193c-37.307-34.504-59.939-84.444-58.026-139.218c.062-1.78.156-3.557.266-5.334a96.63 96.63 0 0 0-50.456.528C6.838 147.614.828 167.63.079 189.069C-1.853 244.403 31.632 292.75 80.178 312.3c18.572-7.747 34.24-21.13 44.835-38.107\"/><path fill=\"#ff9100\" d=\"M125.015 274.191c8.674-13.88 13.933-30.154 14.545-47.687c1.61-46.12-29.394-85.794-72.306-96.865c-.11 1.777-.203 3.555-.265 5.334c-1.913 54.775 20.719 104.714 58.026 139.218\"/><path fill=\"#dd2c00\" d=\"M134.761 0c-24.44 19.58-43.738 45.396-55.414 75.136a180.5 180.5 0 0 0-12.113 54.515c42.912 11.07 73.917 50.745 72.306 96.865c-.612 17.532-5.887 33.79-14.545 47.687a180.7 180.7 0 0 0 56.637 35.56c42.441-19.618 72.553-61.833 74.297-111.764c1.129-32.351-11.3-61.184-28.864-85.521C208.517 86.738 134.76 0 134.76 0\"/></svg>"],"ts":["TypeScript","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><path fill=\"#3178c6\" d=\"M20 0h216c11.046 0 20 8.954 20 20v216c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20V20C0 8.954 8.954 0 20 0\"/><path fill=\"#fff\" d=\"M150.518 200.475v27.62q6.738 3.453 15.938 5.179T185.849 235q9.934 0 18.874-1.899t15.678-6.257q6.738-4.359 10.669-11.394q3.93-7.033 3.93-17.391q0-7.51-2.246-13.163a30.8 30.8 0 0 0-6.479-10.055q-4.232-4.402-10.149-7.898t-13.347-6.602q-5.442-2.245-9.761-4.359t-7.342-4.316q-3.024-2.2-4.665-4.661t-1.641-5.567q0-2.848 1.468-5.135q1.469-2.288 4.147-3.927t6.565-2.547q3.887-.906 8.638-.906q3.456 0 7.299.518q3.844.517 7.732 1.597a54 54 0 0 1 7.558 2.719a41.7 41.7 0 0 1 6.781 3.797v-25.807q-6.306-2.417-13.778-3.582T198.633 107q-9.847 0-18.658 2.115q-8.811 2.114-15.506 6.602q-6.694 4.49-10.582 11.437Q150 134.102 150 143.769q0 12.342 7.127 21.06t21.638 14.759a292 292 0 0 1 10.625 4.575q4.924 2.244 8.509 4.66t5.658 5.265t2.073 6.474a9.9 9.9 0 0 1-1.296 4.963q-1.295 2.287-3.93 3.97t-6.565 2.632t-9.2.95q-8.983 0-17.794-3.151t-16.327-9.451m-46.036-68.733H140V109H41v22.742h35.345V233h28.137z\"/></svg>"],"js":["JavaScript","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><path fill=\"#f7df1e\" d=\"M0 0h256v256H0z\"/><path d=\"m67.312 213.932l19.59-11.856c3.78 6.701 7.218 12.371 15.465 12.371c7.905 0 12.89-3.092 12.89-15.12v-81.798h24.057v82.138c0 24.917-14.606 36.259-35.916 36.259c-19.245 0-30.416-9.967-36.087-21.996m85.07-2.576l19.588-11.341c5.157 8.421 11.859 14.607 23.715 14.607c9.969 0 16.325-4.984 16.325-11.858c0-8.248-6.53-11.17-17.528-15.98l-6.013-2.58c-17.357-7.387-28.87-16.667-28.87-36.257c0-18.044 13.747-31.792 35.228-31.792c15.294 0 26.292 5.328 34.196 19.247l-18.732 12.03c-4.125-7.389-8.591-10.31-15.465-10.31c-7.046 0-11.514 4.468-11.514 10.31c0 7.217 4.468 10.14 14.778 14.608l6.014 2.577c20.45 8.765 31.963 17.7 31.963 37.804c0 21.654-17.012 33.51-39.867 33.51c-22.339 0-36.774-10.654-43.819-24.574\"/></svg>"],"node":["Node.js","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 289\"><path fill=\"#539e43\" d=\"M128 288.464c-3.975 0-7.685-1.06-11.13-2.915l-35.247-20.936c-5.3-2.915-2.65-3.975-1.06-4.505c7.155-2.385 8.48-2.915 15.9-7.156c.796-.53 1.856-.265 2.65.265l27.032 16.166c1.06.53 2.385.53 3.18 0l105.74-61.217c1.06-.53 1.59-1.59 1.59-2.915V83.08c0-1.325-.53-2.385-1.59-2.915l-105.74-60.953c-1.06-.53-2.385-.53-3.18 0L20.405 80.166c-1.06.53-1.59 1.855-1.59 2.915v122.17c0 1.06.53 2.385 1.59 2.915l28.887 16.695c15.636 7.95 25.44-1.325 25.44-10.6V93.68c0-1.59 1.326-3.18 3.181-3.18h13.516c1.59 0 3.18 1.325 3.18 3.18v120.58c0 20.936-11.396 33.126-31.272 33.126c-6.095 0-10.865 0-24.38-6.625l-27.827-15.9C4.24 220.885 0 213.465 0 205.515V83.346C0 75.396 4.24 67.976 11.13 64L116.87 2.783c6.625-3.71 15.635-3.71 22.26 0L244.87 64C251.76 67.975 256 75.395 256 83.346v122.17c0 7.95-4.24 15.37-11.13 19.345L139.13 286.08c-3.445 1.59-7.42 2.385-11.13 2.385m32.596-84.009c-46.377 0-55.917-21.2-55.917-39.221c0-1.59 1.325-3.18 3.18-3.18h13.78c1.59 0 2.916 1.06 2.916 2.65c2.12 14.045 8.215 20.936 36.306 20.936c22.261 0 31.802-5.035 31.802-16.96c0-6.891-2.65-11.926-37.367-15.372c-28.886-2.915-46.907-9.275-46.907-32.33c0-21.467 18.02-34.187 48.232-34.187c33.921 0 50.617 11.66 52.737 37.101q0 1.193-.795 2.385c-.53.53-1.325 1.06-2.12 1.06h-13.78c-1.326 0-2.65-1.06-2.916-2.385c-3.18-14.575-11.395-19.345-33.126-19.345c-24.38 0-27.296 8.48-27.296 14.84c0 7.686 3.445 10.07 36.306 14.31c32.597 4.24 47.967 10.336 47.967 33.127c-.265 23.321-19.345 36.571-53.002 36.571\"/></svg>"],"cloud":["Cloudinary","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 168\"><path fill=\"#3448c5\" d=\"M75.06 75.202a.7.7 0 0 1 .498.208l23.56 23.581a.7.7 0 0 1-.488 1.188h-6.022a.72.72 0 0 0-.721.7v53.015a12.72 12.72 0 0 0 3.71 8.949l3.52 3.52a.7.7 0 0 1-.487 1.187H70.85c-7.027 0-12.723-5.696-12.723-12.723v-53.948a.7.7 0 0 0-.7-.7h-5.938a.7.7 0 0 1-.509-1.188l23.581-23.58a.7.7 0 0 1 .499-.21m52.103 13.656a.7.7 0 0 1 .498.209l23.581 23.496a.7.7 0 0 1-.509 1.188h-6.022a.72.72 0 0 0-.7.72v39.423a12.72 12.72 0 0 0 3.69 8.949l3.541 3.52a.7.7 0 0 1-.509 1.187h-27.716c-7.027 0-12.724-5.696-12.724-12.723v-40.313a.72.72 0 0 0-.7-.721h-6a.7.7 0 0 1-.488-1.188l23.56-23.538a.7.7 0 0 1 .498-.209m52.114 13.51c.183 0 .36.075.487.207l23.581 23.56a.7.7 0 0 1-.487 1.209h-6.044a.7.7 0 0 0-.7.7v25.85a12.72 12.72 0 0 0 3.711 8.949l3.52 3.52a.7.7 0 0 1-.487 1.187h-27.801c-7.027 0-12.724-5.696-12.724-12.723v-26.784a.7.7 0 0 0-.7-.7h-5.937a.7.7 0 0 1-.488-1.208l23.58-23.56a.68.68 0 0 1 .489-.207M126.686-.002c37.04.27 69.71 24.323 80.964 59.614c27.51 3.59 48.15 26.928 48.35 54.668c0 22.895-14.319 41.921-37.438 49.842l-.86.289l-1.06.339v-17.092c14.695-6.192 23.326-18.428 23.326-33.378c-.075-21.097-16.782-38.323-37.78-39.126l-.709-.02h-6.361l-1.527-6.066c-7.494-30.93-35.08-52.79-66.905-53.015a68.18 68.18 0 0 0-61.576 38.23l-2.36 4.861l-4.454.467c-20.112 2.151-36.627 16.862-41.08 36.593c-4.39 19.449 3.898 39.527 20.646 50.231l.734.46v18.025h-.106l-1.59-.721C11.744 152.636-2.99 126.08.51 98.616c3.502-27.463 24.428-49.474 51.68-54.358C66.912 16.851 95.575-.177 126.686-.002\"/></svg>"],"socket":["Socket.IO","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><path fill=\"#010101\" d=\"M96.447 7.382c32.267-8.275 67.929-3.453 96.386 14.11c35.84 21.433 59.238 61.976 59.833 103.71c1.31 42.15-20.659 83.944-55.963 106.865c-39.293 26.433-93.648 27.446-133.775 2.322c-40.9-24.41-64.774-73.645-58.641-120.916c4.94-49.95 43.52-94.005 92.16-106.09\"/><path fill=\"#fff\" d=\"M91.505 27.803c60.964-24.41 135.74 20.658 142.05 86.028c9.824 58.82-38.995 118.593-98.59 120.32c-56.677 5.656-111.449-42.39-113.056-99.304c-4.227-46.08 26.136-91.803 69.596-107.044\"/><path fill=\"#010101\" d=\"M97.637 121.69c27.327-22.326 54.058-45.426 81.98-67.097c-14.646 22.505-29.708 44.711-44.354 67.215c-12.562.06-25.123.06-37.626-.119m23.1 12.443c12.621 0 25.183 0 37.745.179c-27.505 22.206-54.117 45.484-82.099 67.096c14.646-22.505 29.708-44.77 44.354-67.275\"/></svg>"],"flask":["Flask","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018l-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004c.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.4 19.4 0 0 1-1.81-2.83zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647c-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178c2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.3.3 0 0 1 .342.086l.748-.288a.31.31 0 0 1 .341.086z\"/></svg>"],"github":["GitHub","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 250\"><path fill=\"#161614\" d=\"M128.001 0C57.317 0 0 57.307 0 128.001c0 56.554 36.676 104.535 87.535 121.46c6.397 1.185 8.746-2.777 8.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61 7.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902 19.621 13.19 19.621 13.19c11.417 19.568 29.945 13.911 37.249 10.64c1.149-8.272 4.466-13.92 8.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975 5-25.394 13.188-34.358c-1.329-3.224-5.71-16.242 1.24-33.874c0 0 10.749-3.44 35.21 13.121c10.21-2.836 21.16-4.258 32.038-4.307c10.878.049 21.837 1.47 32.066 4.307c24.431-16.56 35.165-13.12 35.165-13.12c6.967 17.63 2.584 30.65 1.255 33.873c8.207 8.964 13.173 20.383 13.173 34.358c0 49.163-29.944 59.988-58.447 63.157c4.591 3.972 8.682 11.762 8.682 23.704c0 17.126-.148 30.91-.148 35.126c0 3.407 2.304 7.398 8.792 6.14C219.37 232.5 256 184.537 256 128.002C256 57.307 198.691 0 128.001 0m-80.06 182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655 1.279-.838 2.205-.399c.93.418 1.46 1.293 1.139 1.931m6.296 5.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566 1.787-.301 2.626.591c.838.903 1 2.088.363 2.66m4.32 7.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547 2.058-.055 2.861 1.075c.782 1.157.782 2.522-.019 3.08m7.304 8.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776 2.213-.558 3.315.49c1.11 1.03 1.45 2.505.701 3.27m9.442 2.81c-.31 1.003-1.75 1.459-3.199 1.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01 1.747-1.484 3.207-1.028c1.446.436 2.396 1.602 2.095 2.622m10.744 1.193c.036 1.055-1.193 1.93-2.715 1.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065 1.202-1.932 2.733-1.958c1.522-.03 2.768.818 2.768 1.868m10.555-.405c.182 1.03-.875 2.088-2.387 2.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114 2.376-2.387c1.514-.263 2.868.356 3.061 1.403\"/></svg>"],"html":["HTML5","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 361\"><path fill=\"#e44d26\" d=\"m255.555 70.766l-23.241 260.36l-104.47 28.962l-104.182-28.922L.445 70.766z\"/><path fill=\"#f16529\" d=\"m128 337.95l84.417-23.403l19.86-222.49H128z\"/><path fill=\"#ebebeb\" d=\"M82.82 155.932H128v-31.937H47.917l.764 8.568l7.85 88.01H128v-31.937H85.739zm7.198 80.61h-32.06l4.474 50.146l65.421 18.16l.147-.04V271.58l-.14.037l-35.568-9.604z\"/><path d=\"M24.18 0h16.23v16.035h14.847V0h16.231v48.558h-16.23v-16.26H40.411v16.26h-16.23V0M92.83 16.103H78.544V0h44.814v16.103h-14.295v32.455h-16.23V16.103zM130.47 0h16.923l10.41 17.062L168.203 0h16.93v48.558h-16.164V24.49l-11.166 17.265h-.28L146.35 24.49v24.068h-15.88zm62.74 0h16.235v32.508h22.824v16.05h-39.06z\"/><path fill=\"#fff\" d=\"M127.89 220.573h39.327l-3.708 41.42l-35.62 9.614v33.226l65.473-18.145l.48-5.396l7.506-84.08l.779-8.576H127.89zm0-64.719v.078h77.143l.64-7.178l1.456-16.191l.763-8.568H127.89z\"/></svg>"],"python":["Python","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 255\"><defs><linearGradient id=\"SVGg39WleeP\" x1=\"12.959%\" x2=\"79.639%\" y1=\"12.039%\" y2=\"78.201%\"><stop offset=\"0%\" stop-color=\"#387eb8\"/><stop offset=\"100%\" stop-color=\"#366994\"/></linearGradient><linearGradient id=\"SVGlXoRkc4T\" x1=\"19.128%\" x2=\"90.742%\" y1=\"20.579%\" y2=\"88.429%\"><stop offset=\"0%\" stop-color=\"#ffe052\"/><stop offset=\"100%\" stop-color=\"#ffc331\"/></linearGradient></defs><path fill=\"url(#SVGg39WleeP)\" d=\"M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072M92.802 19.66a11.12 11.12 0 0 1 11.13 11.13a11.12 11.12 0 0 1-11.13 11.13a11.12 11.12 0 0 1-11.13-11.13a11.12 11.12 0 0 1 11.13-11.13\"/><path fill=\"url(#SVGlXoRkc4T)\" d=\"M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897m34.114-19.586a11.12 11.12 0 0 1-11.13-11.13a11.12 11.12 0 0 1 11.13-11.131a11.12 11.12 0 0 1 11.13 11.13a11.12 11.12 0 0 1-11.13 11.13\"/></svg>"],"flutter":["Flutter","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 284\"><defs><radialGradient id=\"SVGXxQ1kd1i\" cx=\"2.814%\" cy=\"6.818%\" r=\"151.475%\" fx=\"2.814%\" fy=\"6.818%\" gradientTransform=\"matrix(1 0 0 .8077 0 .013)\"><stop offset=\"0%\" stop-color=\"#fff\" stop-opacity=\".1\"/><stop offset=\"100%\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"SVGL0EyQbrD\" x1=\"19.657%\" x2=\"69.874%\" y1=\"81.493%\" y2=\"47.643%\"><stop offset=\"0%\" stop-color=\"#1a237e\" stop-opacity=\".4\"/><stop offset=\"100%\" stop-color=\"#1a237e\" stop-opacity=\"0\"/></linearGradient></defs><path fill=\"#54c5f8\" d=\"M228.864 130.789h-87.187l-76.278 76.296l43.585 43.584zM43.603 185.284L0 141.681L141.681 0h87.187z\"/><path fill=\"#01579b\" d=\"m108.988 250.67l32.693 32.693h87.187l-76.295-76.277z\"/><path fill=\"url(#SVGL0EyQbrD)\" d=\"m108.988 250.67l64.658-22.383l-21.073-21.201z\"/><path fill=\"#29b6f6\" d=\"m108.982 163.478l-43.586 43.585l43.586 43.586l43.585-43.586z\"/><path fill=\"url(#SVGXxQ1kd1i)\" d=\"m228.868 130.79l-76.277 76.277l76.277 76.296h-87.187l-32.693-32.693l-43.602-43.603l76.295-76.278zM141.681 0L0 141.681l43.603 43.603L228.868 0z\"/></svg>"],"java":["Java","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 346\"><path fill=\"#5382a1\" d=\"M82.554 267.473s-13.198 7.675 9.393 10.272c27.369 3.122 41.356 2.675 71.517-3.034c0 0 7.93 4.972 19.003 9.279c-67.611 28.977-153.019-1.679-99.913-16.517m-8.262-37.814s-14.803 10.958 7.805 13.296c29.236 3.016 52.324 3.263 92.276-4.43c0 0 5.526 5.602 14.215 8.666c-81.747 23.904-172.798 1.885-114.296-17.532\"/><path fill=\"#e76f00\" d=\"M143.942 165.515c16.66 19.18-4.377 36.44-4.377 36.44s42.301-21.837 22.874-49.183c-18.144-25.5-32.059-38.172 43.268-81.858c0 0-118.238 29.53-61.765 94.6\"/><path fill=\"#5382a1\" d=\"M233.364 295.442s9.767 8.047-10.757 14.273c-39.026 11.823-162.432 15.393-196.714.471c-12.323-5.36 10.787-12.8 18.056-14.362c7.581-1.644 11.914-1.337 11.914-1.337c-13.705-9.655-88.583 18.957-38.034 27.15c137.853 22.356 251.292-10.066 215.535-26.195M88.9 190.48s-62.771 14.91-22.228 20.323c17.118 2.292 51.243 1.774 83.03-.89c25.978-2.19 52.063-6.85 52.063-6.85s-9.16 3.923-15.787 8.448c-63.744 16.765-186.886 8.966-151.435-8.183c29.981-14.492 54.358-12.848 54.358-12.848m112.605 62.942c64.8-33.672 34.839-66.03 13.927-61.67c-5.126 1.066-7.411 1.99-7.411 1.99s1.903-2.98 5.537-4.27c41.37-14.545 73.187 42.897-13.355 65.647c0 .001 1.003-.895 1.302-1.697\"/><path fill=\"#e76f00\" d=\"M162.439.371s35.887 35.9-34.037 91.101c-56.071 44.282-12.786 69.53-.023 98.377c-32.73-29.53-56.75-55.526-40.635-79.72C111.395 74.612 176.918 57.393 162.439.37\"/><path fill=\"#5382a1\" d=\"M95.268 344.665c62.199 3.982 157.712-2.209 159.974-31.64c0 0-4.348 11.158-51.404 20.018c-53.088 9.99-118.564 8.824-157.399 2.421c.001 0 7.95 6.58 48.83 9.201\"/></svg>"],"cpp":["C++","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 288\"><path fill=\"#649ad2\" d=\"M255.987 84.59c-.002-4.837-1.037-9.112-3.13-12.781c-2.054-3.608-5.133-6.632-9.261-9.023c-34.08-19.651-68.195-39.242-102.264-58.913c-9.185-5.303-18.09-5.11-27.208.27c-13.565 8-81.48 46.91-101.719 58.632C4.071 67.6.015 74.984.013 84.58C0 124.101.013 163.62 0 203.141c0 4.73.993 8.923 2.993 12.537c2.056 3.717 5.177 6.824 9.401 9.269c20.24 11.722 88.164 50.63 101.726 58.631c9.121 5.382 18.027 5.575 27.215.27c34.07-19.672 68.186-39.262 102.272-58.913c4.224-2.444 7.345-5.553 9.401-9.267c1.997-3.614 2.992-7.806 2.992-12.539c0 0 0-79.018-.013-118.539\"/><path fill=\"#004482\" d=\"m128.392 143.476l-125.4 72.202c2.057 3.717 5.178 6.824 9.402 9.269c20.24 11.722 88.164 50.63 101.726 58.631c9.121 5.382 18.027 5.575 27.215.27c34.07-19.672 68.186-39.262 102.272-58.913c4.224-2.444 7.345-5.553 9.401-9.267z\"/><path fill=\"#1a4674\" d=\"M91.25 164.863c7.297 12.738 21.014 21.33 36.75 21.33c15.833 0 29.628-8.7 36.888-21.576l-36.496-21.141z\"/><path fill=\"#01589c\" d=\"M255.987 84.59c-.002-4.837-1.037-9.112-3.13-12.781l-124.465 71.667l124.616 72.192c1.997-3.614 2.99-7.806 2.992-12.539c0 0 0-79.018-.013-118.539\"/><path fill=\"#fff\" d=\"M249.135 148.636h-9.738v9.74h-9.74v-9.74h-9.737V138.9h9.737v-9.738h9.74v9.738h9.738zM128 58.847c31.135 0 58.358 16.74 73.17 41.709l.444.759l-37.001 21.307c-7.333-12.609-20.978-21.094-36.613-21.094c-23.38 0-42.333 18.953-42.333 42.332a42.13 42.13 0 0 0 5.583 21.003c7.297 12.738 21.014 21.33 36.75 21.33c15.659 0 29.325-8.51 36.647-21.153l.241-.423l36.947 21.406c-14.65 25.597-42.228 42.851-73.835 42.851c-31.549 0-59.084-17.185-73.754-42.707c-7.162-12.459-11.26-26.904-11.26-42.307c0-46.95 38.061-85.013 85.014-85.013m75.865 70.314v9.738h9.737v9.737h-9.737v9.74h-9.738v-9.74h-9.738V138.9h9.738v-9.738z\"/></svg>"]};
  for(const [key,d] of Object.entries({video:'M2 5h14v14H2z M16 10l6-4v12l-6-4',motion:'M1 12h5l3-8 5 16 3-8h6',flag:'M5 22V3h14l-3 5 3 5H5'})){
    brands[key]=[key,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="#64eeff" stroke-width="1.7" stroke-linejoin="round" d="'+d+'"/></svg>'];
  }
  // Google Colab mark from Simple Icons (CC0)
  brands.colab=['Google Colab','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#ffb52e" d="M16.941 4.976a7.03 7.03 0 0 0-4.93 2.064a7.033 7.033 0 0 0-.124 9.807l2.395-2.395a3.646 3.646 0 0 1 5.15-5.148l2.397-2.399a7.03 7.03 0 0 0-4.888-1.93m-9.871.01a7.03 7.03 0 0 0-4.888 1.931l2.391 2.391a3.643 3.643 0 0 1 5.023.127l1.734-2.973l-.1-.08a7.03 7.03 0 0 0-4.16-1.396m15.01 2.172l-2.39 2.39a3.646 3.646 0 0 1-5.15 5.15l-2.406 2.407a7.036 7.036 0 0 0 9.945-9.947m-20.148.01a7.033 7.033 0 0 0-.002 9.681l2.397-2.397a3.643 3.643 0 0 1-.004-4.892zm7.664 7.423a3.635 3.635 0 0 1-5.017.113L2.182 17.1a7.03 7.03 0 0 0 9.007.546l.137-.112z"/></svg>'];
  const tech=[
    ['next','next','mongo','gemini','daily'],
    ['react','fast gemini','firebase'],
    ['ts','ts','ts'],
    ['js','node','mongo','cloud','socket'],
    ['js','flask python','gemini'],
    ['video','motion','flag'],
    ['colab','colab','colab'],
    ['python','python','python'],
    ['github','html','js'],
    ['flutter','python','flutter'],
    ['java','java','java'],
    ['java','java','java'],
    ['cpp','cpp','cpp'],
    ['html','python','github']
  ];
  function logos(i){
    const row=document.createElement('span');
    row.className='marks';
    for(const key of tech[current][i].split(' ')){
      const [name,svg]=brands[key];
      const img=new Image();
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
      img.alt=img.title=name;
      img.className=key==='node'?'nodejs':key;
      row.append(img);
    }
    return row;
  }
  let selected=1;
  function diagram(){
    const data=systems[current]||projects[current].slice(3);
    const nodes=data.map(([name,text],i)=>{
      const btn=document.createElement('button');btn.className='node';
      btn.append(logos(i));
      btn.append(name);
      btn.onclick=()=>{
        selected=i;
        $('aside .marks')?.remove();
        $('aside').prepend(logos(i));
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
    $('aside .marks')?.remove();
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
    const research=source.querySelector('.research-link');
    const primary=$('.links a');
    primary.href=(research||source.querySelector('a[href^="https://github.com/"]')).href;
    primary.textContent=research?'Project background ↗':'View on GitHub ↗';
    const demo=source.querySelector('.demo-link');
    $('.demo').hidden=!demo;
    if(demo) $('.demo').href=demo.href; else $('.demo').removeAttribute('href');
    view(mode);
    const next=Math.floor(current/5);
    if(group!==next){
      group=next;angle=0;

      planets.forEach(p=>p.el.remove());
      planets=projects.slice(group*5,group*5+5).map(([name,hue],j)=>{
        const id=j+group*5,el=document.createElement('button'),label=document.createElement('span');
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