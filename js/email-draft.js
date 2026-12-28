(() => {
  const form = document.getElementById('contactForm')
  const status = document.getElementById('formMessage')
  form.addEventListener('submit', event => {
    event.preventDefault()
    const data = new FormData(form)
    const subject = encodeURIComponent(data.get('subject'))
    const body = encodeURIComponent(data.get('message')+'\n\n'+data.get('name')+'\n'+data.get('email'))
    status.style.display = 'block'
    status.textContent = 'Send the draft in your email app. If it did not open, email faheemakbar.cs@gmail.com directly.'
    location.href = 'mailto:faheemakbar.cs@gmail.com?subject='+subject+'&body='+body
  })
  document.getElementById('submitBtn').disabled = false
})()
