const player1=['KeyW','KeyS','KeyA','KeyD'],player2=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']
const axes=()=>({x:0,s:0,jump:false,dash:false})
export class Input {
  constructor(settings){
    this.prefs=settings
    this.touch='ontouchstart' in window||navigator.maxTouchPoints>0
    this.held=new Set();this.pending=[axes(),axes()]
    this.gamepad=[{},{}]
    this.oncommand=()=>{}
    this.enabled=false;this.duo=false
    const key=(event,on)=>{
      if(event.isComposing||event.metaKey||event.ctrlKey||event.altKey||event.target.closest?.('input,textarea'))return
      const key=event.code||event.key
      if(!on){this.held.delete(key);return}
      if((key==='Escape'||key==='KeyP')&&!event.repeat){this.oncommand('pause');return}
      if(!this.enabled){
        if(!event.repeat&&(key==='Enter'||key==='Space')&&document.activeElement===document.body){
          event.preventDefault();this.oncommand('enter')
        }
        return
      }
      let id=0,act
      if(this.duo&&(key==='Enter'||key==='ShiftRight'||key==='Slash'||key==='NumpadEnter'||key==='Period'||key==='Numpad0')){
        id=1;act=(key==='Enter'||key==='NumpadEnter'||key==='Period')?'jump':'dash'
      }else if(key==='Space'||key==='KeyJ')act='jump'
      else if(key==='ShiftLeft'||key==='KeyK'||key==='KeyE'||key==='ShiftRight')act='dash'
      else if(!player1.includes(key)&&!player2.includes(key))return
      event.preventDefault()
      if(act&&!event.repeat)this.pulse(id,act)
      this.held.add(key)
    }
    window.addEventListener('keydown',e=>key(e,true))
    window.addEventListener('keyup',e=>key(e,false))
    window.addEventListener('blur',()=>this.reset())
    window.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!this.touch){this.touch=true;this.refresh()}},{capture:true})
    this.restart()
  }
  get showTouch(){return this.prefs.control===2||(this.prefs.control===0&&this.touch)}
  refresh(){if(this.panel)this.panel.classList.toggle('is-touch',this.showTouch&&!this.duo)}
  restart(){
    this.enabled=false;this.duo=false;this.panel=null;this.reset()
  }
  reset(){
    this.held.clear();this.pending=[axes(),axes()]
    this.stick=null
    if(this.thumb)this.thumb.style.transform=''
    if(this.pad){this.pad.style.left='';this.pad.style.top='';this.pad.classList.remove('moving')}
    this.padVec={x:0,s:0};this.activeButtons=new Map()
    this.panel?.querySelectorAll('.pressing').forEach(n=>n.classList.remove('pressing'))
  }
  pulse(which,what){if(this.enabled)this.pending[which][what]=true}
  bind(panel,duo){
    this.panel=panel;this.duo=duo;this.enabled=true
    this.refresh()
    const zone=panel.querySelector('.movezone'),thumb=this.thumb=panel.querySelector('.thumb'),pad=this.pad=panel.querySelector('.pad')
    if(!zone)return
    const steering=e=>{
      if(!this.enabled||this.stick!==e.pointerId)return
      e.preventDefault()
      const dx=e.clientX-this.ox,dy=e.clientY-this.oy,
        m=Math.max(1,Math.hypot(dx,dy)),r=this.radius,
        gain=Math.min(1,Math.max(0,(m/r-.065)*1.17))
      this.padVec={x:dx/m*gain,s:-dy/m*gain}
      thumb.style.transform='translate('+dx/m*gain*r+'px,'+dy/m*gain*r+'px)'
    }
    zone.onpointerdown=e=>{
      if(!this.enabled||this.stick!==null)return
      const b=pad.getBoundingClientRect()
      this.radius=b.width*.355
      let x=b.x+b.width/2,y=b.y+b.height/2
      if(Math.hypot(e.clientX-x,e.clientY-y)>b.width*.62){
        x=Math.max(b.width*.49,Math.min(innerWidth*.5,e.clientX))
        y=Math.min(innerHeight-b.height*.45,Math.max(b.height*.5,e.clientY))
        pad.style.left=x-b.width*.5+'px';pad.style.top=y-b.height*.5+'px'
      }
      this.ox=x;this.oy=y;this.stick=e.pointerId
      pad.classList.add('moving')
      zone.setPointerCapture(e.pointerId);steering(e)
    }
    zone.onpointermove=steering
    zone.onpointercancel=zone.onlostpointercapture=zone.onpointerup=e=>{
      if(this.stick!==e.pointerId)return
      this.stick=null;this.padVec=axes();thumb.style.transform='';pad.style.left='';pad.style.top='';pad.classList.remove('moving')
    }
    panel.querySelectorAll('[data-act]').forEach(el=>{
      el.onpointerdown=e=>{
        if(!this.enabled)return
        e.preventDefault();el.setPointerCapture(e.pointerId)
        this.activeButtons.set(e.pointerId,el)
        el.classList.add('pressing');this.pulse(0,el.dataset.act)
      }
      el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
        this.activeButtons.delete(e.pointerId);el.classList.remove('pressing')
      }
    })
  }
  read(i){
    let data=this.pending[i];this.pending[i]=axes()
    data.x=i===0?this.padVec.x:0;data.s=i===0?this.padVec.s:0
    const add=k=>{
      data.s+=Number(this.held.has(k[0]))-Number(this.held.has(k[1]))
      data.x+=Number(this.held.has(k[3]))-Number(this.held.has(k[2]))
    }
    if(!i)add(player1)
    if(i||!this.duo)add(player2)
    const pad=this.pads?.[i]
    if(pad){
      const ax=pad.axes[0]||0,ay=pad.axes[1]||0
      if(Math.hypot(ax,ay)>.185){data.x+=ax;data.s-=ay}
    }
    return data
  }
  poll(){
    if(!navigator.getGamepads)return
    try{this.pads=navigator.getGamepads()}catch{return}
    for(let i=0;i<2;i++){
      const g=this.pads[i];if(!g)continue
      const last=this.gamepad[i]
      const check=(btn,what)=>{
        const on=g.buttons[btn]?.pressed||false
        if(on&&!last[what]){
          if(what==='pause')this.oncommand('pause')
          else if(this.enabled)this.pulse(i,what)
          else if(what==='jump')this.oncommand('enter')
        }
        last[what]=on
      }
      check(0,'jump');check(1,'dash');check(9,'pause')
    }
  }
}
