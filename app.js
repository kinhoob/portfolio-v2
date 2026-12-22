
const icon=name=>`<svg class="ui-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-${name}"/></svg>`
function iconLabel(el,text,name='external'){
 const label=document.createElement('span')
 label.textContent=text
 el.replaceChildren(label)
 el.insertAdjacentHTML('beforeend',icon(name))
}

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,modal=$('dialog'),viewer=$('#viewer'),tag=$('#tag'),display=$('#display')
const {P,D}={
  "P": [
    [
      "imperio",
      "Império Lucena",
      "https://imperiolucenacessorios.com.br/",
      "E-commerce · Painel administrativo",
      "Loja de semijoias e acessórios com catálogo, sacola e pedidos por WhatsApp. No painel administrativo, a loja gerencia produtos e variações, estoque, banners, categorias e pedidos, inclusive pelo celular.",
      0
    ],
    [
      "kawache",
      "Kawache",
      "https://kinhoob.github.io/kawache-hamburgueria-demo/unidades/kawache/cardapio/",
      "Hamburgueria · Sistema de pedidos",
      "Cardápio, pedido por QR de mesa e delivery, com painel da equipe: fila por etapas, balcão, PDV, mesas com QR, promoções, faturamento e impressão de ticket 80 mm.",
      0
    ],
    [
      "porto",
      "Boteco Porto Ferreiro",
      "https://boteco-porto-ferreiro.vercel.app/unidades/porto-ferreiro/cardapio",
      "Boteco · Cardápio com pedido por QR",
      "Cardápio editorial em papel claro e serifa, pedido por QR da mesa, horários separados de bar e cozinha e painel da equipe com fila, mesas e faturamento.",
      0
    ],
    [
      "thiago",
      "Portfólio Pessoal",
      "https://kinhoob.github.io/portfolio-thiago/",
      "Editor de vídeo · Portfólio",
      "Portfólio para editor de vídeo e designer: trabalhos para creators, showreel, empresas atendidas e briefing direto.",
      1
    ],
    [
      "wrs",
      "WRS Barber",
      "https://kinhoob.github.io/wrs-barber-previa/",
      "Barbearia · Conceito + e-mail",
      "Agendamento de ponta a ponta: horários livres lidos da Google Agenda e confirmação por email.",
      2
    ],
    [
      "petvida",
      "Pet Vida",
      "https://kinhoob.github.io/pet-vida-previa/",
      "Banho e tosa · Agenda + conceito",
      "Identidade azul e amarela do Instagram e agendamento em 5 passos integrado à Google Agenda.",
      3
    ],
    [
      "rockmyburger",
      "Rock My Burger",
      "https://kinhoob.github.io/rock-my-burger-previa/",
      "Hamburgueria · Cardápio digital",
      "Cardápio com 40 itens reais, duas unidades e pedido montado direto para o WhatsApp da loja.",
      3
    ],
    [
      "overspeed",
      "Overspeed",
      "https://kinhoob.github.io/overspeed-previa/",
      "Automotivo · Institucional",
      "Site de alto impacto para reprogramação de ECU e preparação de motores, com galeria.",
      3
    ],
    [
      "astux",
      "ASTUX",
      "https://kinhoob.github.io/astux-previa/",
      "Estética automotiva",
      "Site escuro e cinematográfico com fotos reais e chamada direta para o orçamento.",
      2
    ],
    [
      "fisionec",
      "Fisionec",
      "https://kinhoob.github.io/fisionec-previa/",
      "Clínica · Institucional",
      "Site institucional para clínica de fisioterapia e núcleo de ensino, com tipografia editorial.",
      2
    ]
  ],
  "D": {
    "yt": [
      [
        "dcgpoEVViNM",
        "PRIMEIRA COMPRA DA CASA",
        "Casa Clutch",
        106925
      ],
      [
        "fAV0r9yumKs",
        "FIZEMOS A MAQUIAGEM DA KIKA!",
        "Casa Clutch",
        6429
      ],
      [
        "fMrR6aI4x40",
        "UM CEGO, UM SURDO E UM MUDO FAZENDO PASTEL",
        "Casa Clutch",
        6132
      ],
      [
        "S9YK_6tsb9M",
        "O QUE DÁ PRA COMPRAR NA BRAZ COM R$200?",
        "Santana",
        1082
      ],
      [
        "ANrPaqlfLFg",
        "ESPECIAL COM REX: DA MENINGITE AO SKATE, A HISTÓRIA DE SUPERAÇÃO DE AMORINHA",
        "Rex",
        537
      ],
      [
        "lXB8Dn48W6s",
        "ELE NUNCA TINHA ANDADO DE SKATE… DEU MUITO ERRADO",
        "Casa Clutch",
        2392
      ],
      [
        "lAgpa49zraI",
        "A NOITE DO PASTEL SAIU DO CONTROLE!",
        "Casa Clutch",
        2280
      ],
      [
        "dDlQF7OR0OY",
        "O SANTANA SE MACHUCOU JOGANDO FUTEBOL!",
        "Casa Clutch",
        1123
      ],
      [
        "XeOziSjtG4A",
        "15 MINUTOS PRA MONTAR UM FIT NA DECATHLON",
        "Santana",
        471
      ],
      [
        "fuHm0X7tbSQ",
        "PERDER NA SINUCA NUNCA DOEU TANTO! #SINUCACHALLENGE",
        "Casa Clutch",
        294
      ]
    ],
    "reels": [
      [
        "Db1qw8qRnNk",
        "Rex",
        "@rex_z77",
        "rex_z77"
      ],
      [
        "Dczj-TvMhn4",
        "JP Victor",
        "@jpvictorzx",
        "jpvictorzx"
      ],
      [
        "DdPuYkUS9FW",
        "Casa Clutch",
        "@casa.clutch",
        "casa.clutch"
      ],
      [
        "Dcy5_BAp-Ic",
        "Juan Milioni",
        "@juanmilioni",
        "juanmilioni"
      ],
      [
        "Dc_na-RpHoE",
        "Juan Milioni",
        "@juanmilioni",
        "juanmilioni"
      ]
    ],
    "ch": [
      [
        "eusourex",
        "Rex",
        "@eusourex",
        "219 mil",
        "https://yt3.googleusercontent.com/UTwikH_TuyY7-zEhHEr8d16idXaw7ebhXYo3XcGZ0NhXMOgGaI2U6DFQfkLkR_8-AxBkDsXMdA=s160-c-k-c0x00ffffff-no-rj"
      ],
      [
        "_manosan",
        "Santana",
        "@_manosan",
        "17,8 mil",
        "https://yt3.googleusercontent.com/UR_Ospfe4eFTbLwhU63Rj7CC7Hqla3ZJqkyceBwy0lbNnX0es4y_K1NbtFlgq9r3X7OcOOl61Q=s160-c-k-c0x00ffffff-no-rj"
      ],
      [
        "CasaClutch",
        "Casa Clutch",
        "@CasaClutch",
        "16,2 mil",
        "https://yt3.googleusercontent.com/fsQJ1UtWrV2FJfHR5yaG_9ceXGtA-KHgGbzJjV6IPuljDzNIp8k3hsNEpub0JSb5P9L5uGri=s160-c-k-c0x00ffffff-no-rj"
      ]
    ],
    "ig": [
      [
        "rex_z77",
        "Rex",
        "@rex_z77",
        "1,8 milhão"
      ],
      [
        "jpvictorzx",
        "JP Victor",
        "@jpvictorzx",
        "995 mil"
      ],
      [
        "casa.clutch",
        "Casa Clutch",
        "@casa.clutch",
        "37,7 mil"
      ],
      [
        "juanmilioni",
        "Juan Milioni",
        "@juanmilioni",
        "67,7 mil"
      ]
    ]
  }
},assets={
  "imperio.jpg": "assets/imperio.jpg",
  "kawache.jpg": "assets/kawache.jpg",
  "porto.jpg": "assets/porto.jpg",
  "thiago.jpg": "assets/thiago.jpg",
  "thiago.mp4": "assets/thiago.mp4",
  "wrs.jpg": "assets/wrs.jpg",
  "wrs.mp4": "assets/wrs.mp4",
  "petvida.jpg": "assets/petvida.jpg",
  "petvida.mp4": "assets/petvida.mp4",
  "rockmyburger.jpg": "assets/rockmyburger.jpg",
  "rockmyburger.mp4": "assets/rockmyburger.mp4",
  "overspeed.jpg": "assets/overspeed.jpg",
  "overspeed.mp4": "assets/overspeed.mp4",
  "astux.jpg": "assets/astux.jpg",
  "astux.mp4": "assets/astux.mp4",
  "fisionec.jpg": "assets/fisionec.jpg",
  "fisionec.mp4": "assets/fisionec.mp4",
  "eras-1.jpg": "assets/eras-1.jpg",
  "eras-1.mp4": "assets/eras-1.mp4",
  "motion-1.jpg": "assets/motion-1.jpg",
  "motion-1.mp4": "assets/motion-1.mp4?v=muted",
  "eras-v2.jpg": "assets/eras-v2.jpg",
  "eras-v2.mp4": "assets/eras-v2.mp4?v=muted",
  "motion.jpg": "assets/motion.jpg",
  "motion.mp4": "assets/motion.mp4?v=muted",
  "0.jpg": "assets/0.jpg",
  "1.jpg": "assets/1.jpg",
  "2.jpg": "assets/2.jpg",
  "3.jpg": "assets/3.jpg",
  "4.jpg": "assets/4.jpg",
  "5.jpg": "assets/5.jpg",
  "6.jpg": "assets/6.jpg",
  "7.jpg": "assets/7.jpg",
  "8.jpg": "assets/8.jpg",
  "9.jpg": "assets/9.jpg",
  "r0.jpg": "assets/r0.jpg",
  "r1.jpg": "assets/r1.jpg",
  "r2.jpg": "assets/r2.jpg",
  "r3.jpg": "assets/r3.jpg",
  "r4.jpg": "assets/r4.jpg"
}
const picker=$('#language'),siteHeader=$('#site-header'),backTop=$('#back-top')
let language='pt'
try{const saved=localStorage.getItem('portfolioLanguage');if(Object.hasOwn(localeInfo,saved))language=saved}catch{}
const t=key=>translations[key][localeInfo[language][1]], locale=()=>localeInfo[language][0]
const caseName=i=>P[i][0]==='thiago'?t('personal'):P[i][1]
function caseText(i,part){
 const record=P[i], index=localeInfo[language][1]
 return index?caseTranslations[record[0]][index-1][part]:record[3+part]
}
const quoteLinks=all('.quote-link, footer .links .solid').map(a=>[a,a.getAttribute('href')])
function applyLanguage(){
 root.lang=locale();picker.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===language));picker.parentElement.hidden=false
 document.title=t('pageTitle')
 $('meta[name="description"]').content=t('pageDescription')
 for(const [selector,attr,key] of [['[data-copy]',null,'copy'],['[data-label]','aria-label','label'],['[data-title]','title','title'],['[data-alt]','alt','alt']]){
  for(const el of all(selector)){
   const text=t(el.dataset[key]);if(attr)el.setAttribute(attr,text);else el.textContent=text
  }
 }
 for(const [a,href] of quoteLinks){
  const url=new URL(href);url.searchParams.set('text',t('prefill'));a.href=language==='pt'?href:url.href
 }
 all('.caseBtn').forEach((b,i)=>{
  b.querySelector('strong').textContent=caseName(i)
  b.querySelector('sub').textContent=caseText(i,0)
  b.dataset.tag=t('openCase')
 })
 if(active>=0)$('#copy').textContent=caseText(active,1)
 all('.yt').forEach((b,i)=>{
  b.dataset.tag=t('watch')
  b.querySelector('.by').textContent=D.yt[i][2]+' · '+D.yt[i][3].toLocaleString(locale())+' '+t('views')
 })
 all('.vertical').forEach(b=>{b.dataset.tag=t('watchReel')})
 updateFilmLabels();sync();clock()
}
picker.addEventListener('click',e=>{
 const button=e.target.closest('button[data-lang]')
 if(!button||!Object.hasOwn(localeInfo,button.dataset.lang)||language===button.dataset.lang)return
 language=button.dataset.lang
 try{localStorage.setItem('portfolioLanguage',language)}catch{}
 applyLanguage()
})
const paused=reduce
let active=-1,mobile=false,kind='',caseIndex=-1,stopFrameWatch=()=>{},visible=new Set()
$('footer video').src=$('.hero video').src
function clock(){$('time').textContent=new Date().toLocaleTimeString(locale(),{timeZone:'America/Recife',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,10000)
function play(v,on){if(!on||paused||modal.open||(v.closest(".slide")&&v.closest(".slide").dataset.pos!=="0"))v.pause();else if(v.paused)v.play().catch(()=>{})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);play(e.target,e.isIntersecting)}))
function sync(){visible.forEach(v=>play(v,true))}
function preview(i){
if(active===i)return;active=i;let [key,n,u,c,d,k]=P[i],prev=display.firstElementChild
if(prev.tagName==='VIDEO'){io.unobserve(prev);visible.delete(prev);prev.pause()}
let el=document.createElement(k?'video':'img'),poster=assets[key+'.jpg']
if(k){el.muted=true;el.loop=true;el.playsInline=true;el.poster=poster;el.src=assets[key+'.mp4'];io.observe(el)}else{el.src=poster;el.alt=n}
display.style.setProperty('--cover','url("'+poster+'")')
if(prev.tagName!=='SPAN')prev.remove();display.prepend(el);$('#copy').textContent=caseText(i,1)
}
P.forEach(([key,n,u,c,d,k],i)=>{
if(i===0||key==='thiago'){let g=document.createElement('p');g.className='group small';g.dataset.copy=i?'sitesGroup':'systemsGroup';g.textContent=t(g.dataset.copy);$('#cases').append(g)}
let b=document.createElement('button');b.className='caseBtn';b.dataset.tag=t('openCase')
b.innerHTML='<span class="small">'+String(i+1).padStart(2,'0')+'</span><span><strong>'+n+'</strong><sub>'+c+'</sub></span><b>'+icon('external')+'</b><img alt="" src="'+assets[key+'.jpg']+'">'
b.onpointerenter=b.onfocus=()=>preview(i);b.onclick=()=>openCase(i);$('#cases').append(b)
})
display.onclick=()=>openCase(active)
function openBox(type,title,description,url,label){
kind=type;modal.dataset.kind=type;tag.className='';$('#title').textContent=title;$('#details').textContent=description;$('#details').hidden=!description
const web=type==='web'
$('.case-modes').hidden=$('#case-nav').hidden=$('#case-category').hidden=$('.case-summary .small').hidden=$('#fiction-note').hidden=!web
$('#external').hidden=!url;$('#external').href=url||'';iconLabel($('#external'),label||t('openSite'))
stopFrameWatch();viewer.replaceChildren();
if(!modal.open){modal.showModal();$('#close').focus();sync()}
}
function frame(url,title){
let f=document.createElement('iframe');f.title=title;f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.src=url;viewer.append(f);return f
}
function moveCase(step){openCase((caseIndex+step+P.length)%P.length)}
$('#case-prev').onclick=()=>moveCase(-1)
$('#case-next').onclick=()=>moveCase(1)
modal.addEventListener('keydown',e=>{
  if(kind!=='web'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault();moveCase(e.key==='ArrowRight'?1:-1)
})
function openCase(i){
  const [key,,url]=P[i]
  if(kind!=='web')mobile=matchMedia('(max-width:760px)').matches
  $('#case-category').textContent=caseText(i,0)
  caseIndex=i
  openBox('web',caseName(i),caseText(i,1),url)
  $('#case-prev strong').textContent=caseName((i-1+P.length)%P.length)
  $('#case-next strong').textContent=caseName((i+1)%P.length)
  $('#case-position').textContent=String(i+1).padStart(2,'0')+' / '+String(P.length).padStart(2,'0')
  const f=frame(url,caseName(i))
  if(key==='kawache')watchKawache(f,url)
  fit();modal.scrollTop=0
}
function watchKawache(f,url){
  const cover=document.createElement('div')
  cover.className='case-cover'
  cover.style.setProperty('--case-cover','url("'+assets['kawache.jpg']+'")')
  cover.innerHTML='<div><p role="status"></p><a class="solid" target="_blank" rel="noopener"></a></div>'
  cover.querySelector('p').textContent=t('menuLoading')
  iconLabel(cover.querySelector('a'),t('openMenu'))
  cover.querySelector('a').href=url
  viewer.append(cover)
  f.style.visibility='hidden'
  const sameOrigin=new URL(url).origin===location.origin
  let timer,deadline
  const stop=()=>{clearInterval(timer);clearTimeout(deadline);f.removeEventListener('load',check)}
  const show=()=>{stop();f.style.visibility='';cover.remove()}
  // The Pages iframe is same-origin in production. A load event also fires on
  // network errors, so wait for the menu to render rather than the HTML shell.
  function check(){
    if(!sameOrigin){show();return}
    const doc=f.contentDocument
    if(doc?.querySelector('#conteudo > *')&&!doc.querySelector('#k-loader:not(.done)'))show()
  }
  f.addEventListener('load',check)
  if(sameOrigin)timer=setInterval(check,200)
  deadline=setTimeout(()=>{
    cover.querySelector('p').textContent=t('menuFailed')
    clearInterval(timer)
  },8000)
  stopFrameWatch=stop
}
function fit(){
  if(kind!=='web'||!modal.open)return
  modal.dataset.preview=mobile?'phone':'desktop'
  $('#pc').setAttribute('aria-pressed',!mobile);$('#phone').setAttribute('aria-pressed',mobile)
  if(mobile)return // Give the embedded site a native responsive viewport, without zooming the iframe.
  const w=viewer.clientWidth,h=viewer.clientHeight
  if(!w||!h)return
  const fw=Math.max(1280,w),scale=w/fw
  viewer.style.setProperty('--frame-w',fw+'px')
  viewer.style.setProperty('--frame-h',h/scale+'px')
  viewer.style.setProperty('--frame-scale',scale)
}
$('#pc').onclick=()=>{mobile=false;fit()};$('#phone').onclick=()=>{mobile=true;fit()}
new ResizeObserver(fit).observe(viewer)
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{stopFrameWatch();viewer.replaceChildren();kind='';caseIndex=-1;delete modal.dataset.preview;delete modal.dataset.kind;sync()}
function shelf(id,name,data,vertical){
let box=$(id);box.innerHTML='<div class="row"><h3>'+name+'</h3><div class="arrows"><button class="round" aria-label="Anterior" data-label="previous">'+icon('left')+'</button><button class="round" aria-label="Próximo" data-label="next">'+icon('right')+'</button></div></div><div class="rail"></div>'
let rail=box.lastChild
data.forEach(([code,originalTitle,who],i)=>{
let b=document.createElement('button');b.className=vertical?'vertical':'yt';let url=vertical?'https://www.instagram.com/reel/'+code+'/':'https://www.youtube.com/watch?v='+code
let title=vertical?originalTitle:originalTitle[0]+originalTitle.slice(1).toLocaleLowerCase('pt-BR')
b.dataset.tag=vertical?t('watchReel'):t('watch')
b.innerHTML='<span class="thumb"><img alt="" loading="lazy" src="'+assets[(vertical?'r':'')+i+'.jpg']+'"><b>'+icon(vertical?'external':'play')+'</b></span><span class="caption">'+title+'</span><span class="by">'+who+'</span>'
b.onclick=()=>{
if(vertical){window.open(url,'_blank','noopener');return}
openBox('yt',title,t('playerNote'),url,t('openYoutube'))
if(location.protocol==='file:'){let img=new Image();img.src=assets[i+'.jpg'];img.alt=title;let a=document.createElement('a');a.className='solid';a.href=url;a.target='_blank';a.rel='noopener';iconLabel(a,t('openYoutube'),'play');viewer.append(img,a);$('#details').textContent=t('localPreview')}
else frame('https://www.youtube-nocookie.com/embed/'+code+'?autoplay=1&playsinline=1',title)
}
if(!vertical)b.querySelector('.by').textContent+=' · '+data[i][3].toLocaleString(locale())+' '+t('views')
rail.append(b)
})
if(!vertical)box.insertAdjacentHTML('beforeend','<p class="stamp" data-copy="viewsDate">Visualizações registradas em outubro de 2026.</p>')
let arrows=box.querySelectorAll('button.round')
function scrollState(){arrows[0].disabled=rail.scrollLeft<2;arrows[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2}
arrows.forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:paused?'instant':'smooth'}))
rail.onscroll=scrollState;new ResizeObserver(scrollState).observe(rail)
}
shelf('#youtube','YouTube',D.yt,false);shelf('#reels','Reels',D.reels,true)
const carousel=$('.films'), durations=['0:14','0:20','0:24','0:21']
const films=[['motion-1','Apresentação'],['eras-1','Eras / Wear'],['motion','Marca em movimento'],['eras-v2','Eras / Molduras']]
carousel.setAttribute('role','region')
carousel.dataset.label='motionCarousel'
carousel.insertAdjacentHTML('afterend','<div class="film-controls"><button class="round" data-label="previousMotion">'+icon('left')+'</button><div class="film-info"><div aria-live="polite"><span class="small"></span><strong></strong></div><div class="film-steps"></div></div><button class="round" data-label="nextMotion">'+icon('right')+'</button></div>')
const filmTitle=i=>['presentation',null,'brandMotion','frames'][i]?t(['presentation',null,'brandMotion','frames'][i]):films[i][1]
let current=0,drag=null,moved=false
const slides=films.map(([id,title],i)=>{
  const slide=document.createElement('button')
  slide.className='slide'+(i?' portrait':'')
  slide.innerHTML='<span class="thumb"><video muted playsinline loop preload="none"></video><b>'+icon('play')+'</b></span>'
  const clip=slide.querySelector('video')
  clip.poster=assets[id+'.jpg']
  clip.src=assets[id+'.mp4']
  clip.muted=true
  slide.onclick=e=>{
    if(moved&&e.detail)return
    if(current!==i)return selectFilm(i)
    openBox('motion',filmTitle(i),i===1?t('silent'):'')
    const player=document.createElement('video')
    player.controls=player.playsInline=player.defaultMuted=player.muted=true
    player.src=clip.src
    viewer.append(player)
    player.play().catch(()=>{})
  }
  carousel.append(slide)
  const step=document.createElement('button')
  step.onclick=()=>selectFilm(i)
  $('.film-steps').append(step)
  return slide
})
function selectFilm(i){
  current=(i+films.length)%films.length
  carousel.classList.toggle('narrow',current!==0)
  slides.forEach((slide,j)=>{
    const pos=(j-current+5)%4-1
    slide.dataset.pos=pos
    slide.tabIndex=pos===0?0:-1
    slide.inert=pos===2
    const clip=slide.querySelector('video')
    if(pos)clip.pause()
    else if(visible.has(clip))play(clip,true)
    $('.film-steps').children[j].setAttribute('aria-current',pos===0)
  })
  updateFilmLabels()
  $('.film-info .small').textContent='0'+(current+1)+' / 04  ·  '+(current?'9∶16':'16∶9')+'  ·  '+durations[current]
}
function updateFilmLabels(){
  slides.forEach((slide,j)=>{
    slide.setAttribute('aria-label',t(slide.dataset.pos==='0'?'play':'select')+' '+filmTitle(j))
    $('.film-steps').children[j].setAttribute('aria-label',t('select')+' '+filmTitle(j))
  })
  $('.film-info strong').textContent=filmTitle(current)
}
selectFilm(0)
all('.film-controls .round').forEach((b,i)=>b.onclick=()=>selectFilm(current+(i?1:-1)))
$('#motion').addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  selectFilm(current+(e.key==='ArrowRight'?1:-1))
  slides[current].focus({preventScroll:true})
})
carousel.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  moved=false
  drag={x:e.clientX,y:e.clientY,id:e.pointerId}
}
carousel.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return
  const dx=e.clientX-drag.x
  if(!moved&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(e.clientY-drag.y)){
    moved=true
    carousel.setPointerCapture(e.pointerId)
    carousel.classList.add('dragging')
  }
  if(moved)carousel.style.setProperty('--dx',Math.max(-150,Math.min(150,dx*.65))+'px')
}
function release(e){
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  drag=null
  carousel.classList.remove('dragging')
  carousel.style.removeProperty('--dx')
  if(moved&&Math.abs(dx)>40&&e.type==='pointerup')selectFilm(current-Math.sign(dx))
}
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)

all('video').forEach(v=>io.observe(v));preview(0);applyLanguage()
function scrollFX(){
siteHeader.classList.toggle('scrolled',scrollY>12)
const showTop=$('#inicio').getBoundingClientRect().bottom<=siteHeader.offsetHeight
if(!showTop&&document.activeElement===backTop)$('.logo').focus({preventScroll:true})
backTop.hidden=!showTop
if(paused)return
root.style.setProperty('--move',Math.min(scrollY,innerHeight)*.24+'px');root.style.setProperty('--turn',scrollY*.12+'deg');root.style.setProperty('--photo',Math.max(-6,Math.min(6,-$('#sobre').getBoundingClientRect().top/innerHeight*10))+'%')
}
addEventListener('scroll',()=>{tag.className='';scrollFX()},{passive:true})
addEventListener('resize',scrollFX);scrollFX()
let reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');reveal.unobserve(e.target)}}))
if(!paused)all('#trabalhos h2,.caseBtn,.shelf,.films,#sobre>div,footer h2').forEach(el=>{el.classList.add('rise','waiting');reveal.observe(el)})
document.addEventListener('pointermove',e=>{
if(paused||e.pointerType!=='mouse'||modal.open)return
let t=e.target.closest('[data-tag]'),row=e.target.closest('.caseBtn')
tag.classList.toggle('show',!!t)
if(t){if(tag.firstElementChild?.textContent!==t.dataset.tag||tag.dataset.kind!==t.className){iconLabel(tag,t.dataset.tag,t.classList.contains('yt')?'play':'external');tag.dataset.kind=t.className}tag.style.transform='translate('+Math.min(innerWidth-165,e.clientX+15)+'px,'+Math.min(innerHeight-55,e.clientY+15)+'px)'}
display.style.setProperty('--rx',row?(e.clientY/innerHeight-.5)*-10+'deg':'0deg');display.style.setProperty('--ry',row?(e.clientX/innerWidth-.28)*17+'deg':'0deg')
})
document.documentElement.onpointerleave=()=>tag.className=''
document.addEventListener('click',e=>{
if(paused||modal.open||!e.detail||e.target.closest('a,button,video,iframe,dialog,input,nav')||getSelection().toString())return
for(let i=0;i<11;i++){
let dot=document.createElement('i'),ring=!i,theta=i*Math.PI/5,r=38+Math.random()*40
dot.style.cssText='position:fixed;z-index:99;pointer-events:none;left:'+e.clientX+'px;top:'+e.clientY+'px;border-radius:50%;'+(ring?'margin:-10px;width:20px;height:20px;border:1px solid #ff744c':'width:6px;height:6px;background:'+['#ff7049','#48d9d0','#ffa934'][i%3])
document.body.append(dot);dot.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:ring?'scale(6)':'translate('+r*Math.cos(theta)+'px,'+r*Math.sin(theta)+'px) scale(.12)'}],{duration:740,easing:'cubic-bezier(.13,.72,.27,1)'}).onfinish=()=>dot.remove()
}
})
