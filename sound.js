// Short interface effects. No background audio and no sound until a user gesture.
(() => {
  const toggle=document.querySelector('#sound')
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio){toggle.hidden=true;return}
  let context, output, enabled=true, lastHover=-Infinity
  try{enabled=localStorage.getItem('portfolioSound')!=='0'}catch{}
  const sync=()=>toggle.setAttribute('aria-pressed',enabled)
  sync()
  async function ready(){
    if(!enabled)return false
    try{
      if(!context){
        context=new Audio()
        output=context.createGain();output.gain.value=.45;output.connect(context.destination)
      }
      if(context.state!=='running')await context.resume()
      return enabled&&context.state==='running'
    }catch{return false}
  }
  function tone(start,end,duration,volume,type='sine',delay=0){
    if(!enabled||context?.state!=='running')return
    const osc=context.createOscillator(), gain=context.createGain(), t=context.currentTime+delay
    osc.type=type
    osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+duration)
    gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
    osc.connect(gain);gain.connect(output);osc.start(t);osc.stop(t+duration+.015)
    osc.onended=()=>{osc.disconnect();gain.disconnect()}
  }
  toggle.addEventListener('click',async ()=>{
    enabled=!enabled
    try{localStorage.setItem('portfolioSound',enabled?'1':'0')}catch{}
    sync()
    if(!enabled){context?.suspend().catch(()=>{});return}
    if(await ready()){tone(620,620,.09,.07);tone(930,930,.13,.055,'sine',.065)}
  })
  const control=e=>e.target.closest('a[href],button:not(:disabled)')
  const eligible=el=>el&&el!==toggle&&!el.closest('#motion, #viewer')
  document.addEventListener('pointerover',e=>{
    const el=control(e)
    if(e.pointerType!=='mouse'||!eligible(el)||el.contains(e.relatedTarget)||performance.now()-lastHover<90||context?.state!=='running')return
    lastHover=performance.now()
    tone(2040,1600,.046,.026)
  })
  document.addEventListener('click',async e=>{
    const el=control(e)
    if(!e.isTrusted||!eligible(el)||!(await ready()))return
    if(el.matches('.caseBtn,#display'))tone(320,750,.19,.071)
    else if(el.matches('#close'))tone(720,265,.18,.065)
    else{tone(560,310,.082,.08,'triangle');tone(1120,900,.047,.028)}
  })
})()
