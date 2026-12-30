(() => {
  const get=id=>document.getElementById(id)
  const form=get('contactForm'), status=get('formMessage')
  if(!form)return
  const address='faheemakbar.cs@gmail.com'
  const year=get('current-year')
  if(year)year.textContent=new Date().getFullYear()
  const time=get('local-time')
  if(time){
    const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Karachi',hour:'numeric',minute:'2-digit'})
    const tick=()=>{time.textContent=' · '+clock.format(new Date())}
    tick()
    setInterval(tick,30000)
  }
  function draft(){
    const data=new FormData(form)
    return {subject:data.get('subject').trim(),body:data.get('message').trim()+'\n\n'+data.get('name').trim()+'\n'+data.get('email').trim()}
  }
  form.addEventListener('submit',event=>{
    event.preventDefault()
    const {subject,body}=draft()
    status.style.display='block'
    status.textContent='Send the draft in your email app. If it didn’t open, email '+address+' directly.'
    location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  })
  get('submitBtn').disabled=false
  function enableCopy(id,target,content,message){
    const btn=get(id)
    if(!btn)return
    btn.hidden=false
    btn.onclick=async()=>{
      const text=content()
      if(!text)return
      try{
        await navigator.clipboard.writeText(text)
        target.textContent=message
      }catch{
        target.textContent='Select and copy this text manually:\n'+text
      }
    }
  }
  enableCopy('copy-email',get('copy-status'),()=>address,'Email address copied.')
  enableCopy('copy-draft',status,()=>{
    if(!form.reportValidity())return
    const {subject,body}=draft()
    return 'To: '+address+'\nSubject: '+subject+'\n\n'+body
  },'Draft copied. Paste it into your email app to send.')
  form.oninput=()=>{status.textContent=''}
})()