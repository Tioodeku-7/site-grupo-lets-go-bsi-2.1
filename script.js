(function(){
  const html = document.documentElement
  const tema = document.getElementById('themeBtn')
  const menuBtn = document.querySelector('.nav-toggle')
  const menu = document.getElementById('menu') || document.querySelector('.nav')
  const ano = document.getElementById('year')
  const topo = document.querySelector('.backtop')
  const form = document.querySelector('form')

  if(ano) ano.textContent = new Date().getFullYear()

  const guardado = localStorage.getItem('tema')
  if(guardado === 'light') html.classList.add('light')
  if(tema){
    tema.onclick = ()=>{
      html.classList.toggle('light')
      localStorage.setItem('tema', html.classList.contains('light') ? 'light' : 'dark')
    }
  }

  if(menuBtn && menu){
    menuBtn.onclick = ()=>{
      const ativo = menu.getAttribute('aria-expanded') === 'true'
      menu.setAttribute('aria-expanded', !ativo)
      menuBtn.setAttribute('aria-expanded', !ativo)
    }
  }

  if(topo){
    topo.onclick = e=>{
      e.preventDefault()
      scrollTo({top:0,behavior:'smooth'})
    }
  }

  if(form){
    form.onsubmit = e=>{
      e.preventDefault()
      const nome = form.nome.value.trim()
      const email = form.email.value.trim()
      const msg = form.mensagem.value.trim()
      if(!nome || !email || !msg) return alert('Preencha todos os campos.')
      const aviso = document.createElement('div')
      aviso.className = 'modal'
      aviso.innerHTML = `<div class="modal__box"><p>Mensagem enviada!</p><button class="btn btn--primary">Ok</button></div>`
      document.body.append(aviso)
      aviso.querySelector('button').onclick = ()=>aviso.remove()
      form.reset()
    }
  }

  const ver = new IntersectionObserver(ent=>{
    ent.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('mostrar')
    })
  },{threshold:.1})
  document.querySelectorAll('section').forEach(s=>ver.observe(s))
})()


