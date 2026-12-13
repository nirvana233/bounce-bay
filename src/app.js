import * as T from 'three'
import { initIcons,icon } from './icons.js'
import { Lobby } from './lobby.js'
import { RaceView } from './race.js'
import * as Lite from './lite.js'
import { Sim,STEP } from './sim.js'
import { Rooms } from './rooms.js'
import { Input } from './input.js'
import { NAMES } from './maps.js'
import { Recorder,verifyReplay } from './replay.js'
import { coaches } from './coaches.js'
import { asset,modes,cleanName,readData,saveData,$,timeLabel } from './support.js'
import { Sound } from './audio.js'
import { Hud } from './hud.js'
import { Panels } from './panels.js'
import { skins } from './cast.js'

const publicURL='https://bounce-bay-party.nirvana23333.chatgpt.site/'
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
function sparkles(){
  const coords=[7,24,76,93,33,75,67,19,38,85,71,14,31,61,27,66,92,81,78,36,65,12,36,31,74,85]
  $('sparkles').innerHTML=coords.map((x,i)=>{
    const y=14+(i*41)%81
    const size=i<15?.53+(i*17%15)*.07:.95+(i*4%13)*.177
    return `<i class="${i<15?'twinkle':'bubble'}" style="--x:${x}%;--y:${y}%;--sz:${size}vmax;--d:${9+i%7}s;--delay:-${i*1.274}s"></i>`
  }).join('')
}
export class Game {
  constructor(){
    this.data=readData()
    this.prefs=this.data.prefs
    this.mode='cup';this.course=0;this.stage=0
    this.friend=null;this.replay=null;this.sim=null
    this.sound=new Sound()
    this.sound.settings(this.prefs)
    this.input=new Input(this.prefs)
    this.panels=new Panels(this)
    this.room=new Rooms(this)
    this.state='lobby'
    this.renderer=null;this.automaticScale=1
    this.last=0;this.frames=0;this.spent=0;this.skipFrames=0
    this.initRenderer()
    this.lobby=this.renderer?new Lobby(this.renderer,this.data.skin):new Lite.LiteLobby(this.ctx,this.data.skin)
    this.bind()
    initIcons();sparkles();this.refresh()
    this.resize()
    this.sound.music('lobby')
    this.challengeLink()
  }
  initRenderer(){
    const screen=$('screen')
    const opts={antialias:true,alpha:true,powerPreference:'high-performance',premultipliedAlpha:true}
    try{
      const context=screen.getContext('webgl2',opts)
      if(context){
        this.renderer=new T.WebGLRenderer({...opts,canvas:screen,context})
        this.renderer.setClearColor(0,0)
        screen.addEventListener('webglcontextlost',e=>{
          e.preventDefault()
          if(this.state==='race')this.pause()
          this.toast('图形服务已暂停，正在恢复')
        })
        screen.addEventListener('webglcontextrestored',()=>{this.resize();this.toast('画面已恢复')})
      }
    }catch(e){console.warn('已切换到兼容画面',e)}
    if(!this.renderer){
      if(!screen.getContext('2d'))screen.replaceWith(screen.cloneNode(false))
      this.ctx=$('screen').getContext('2d')
    }
  }
  bind(){
    this.input.oncommand=act=>this.action(act)
    for(const name of ['keydown','pointerdown','touchend'])window.addEventListener(name,()=>this.sound.unlock(),{capture:true,passive:true})
    document.addEventListener('click',e=>{
      const el=e.target.closest('[data-do]')
      if(!el||el.disabled)return
      this.action(el.dataset.do)
    })
    const pet=$('pet');let lastX=null,traveled=0
    pet.onpointerdown=e=>{lastX=e.clientX;traveled=0;pet.setPointerCapture(e.pointerId)}
    pet.onpointermove=e=>{
      if(lastX===null||!pet.hasPointerCapture(e.pointerId))return
      const d=e.clientX-lastX
      lastX=e.clientX;traveled+=Math.abs(d)
      if(traveled>4)this.lobby.turn(d/Math.min(innerHeight,innerWidth)*7)
    }
    pet.onpointerup=pet.onpointercancel=()=>lastX=null
    pet.onclick=e=>{if(traveled>6&&e.detail)e.stopPropagation()}
    window.addEventListener('resize',()=>this.resize())
    window.addEventListener('orientationchange',()=>{this.input.reset();this.resize()})
    window.addEventListener('hashchange',()=>{if(this.state==='lobby')this.challengeLink()})
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden&&this.state==='race')this.pause()
      this.last=0;this.input.reset()
    })
    window.addEventListener('blur',()=>{if(this.state==='race')this.pause()})
  }
  resize(){
    const w=window.innerWidth,h=window.innerHeight
    if(!w||!h)return
    const active=['race','pause','finish','result','loading'].includes(this.state)
    const pixelCap=active?([1510000,508000,1350000,3100000][this.prefs.quality]):2490000
    const scale=active&&!this.prefs.quality?this.automaticScale:1
    const ratio=Math.min(devicePixelRatio||1,Math.sqrt(pixelCap/w/h),2.3)*scale
    if(this.renderer){
      this.renderer.setPixelRatio(ratio)
      this.renderer.setSize(w,h,false)
    }else{
      this.ctx.canvas.width=Math.ceil(w*ratio);this.ctx.canvas.height=Math.ceil(h*ratio)
    }
    this.lobby?.resize(w,h);this.view?.resize(w,h)
  }
  persist(){
    if(!saveData(this.data)&&!this.noStore){this.noStore=true;this.toast('当前浏览器仅在本次打开时保留进度')}
    this.refresh()
  }
  refresh(){
    const {skin,name,coins,xp,crowns}=this.data
    $('avatar').src=asset('face'+skin)
    $('avatar').parentElement.style.backgroundColor=skins[skin].bg
    $('name').textContent=name
    $('level').textContent='Lv. '+(1+Math.floor(xp/100))
    $('xp').style.width=(xp%100)+'%'
    $('money').textContent=coins.toLocaleString('en-US')
    $('crowns').textContent=crowns
    const audible=this.prefs.fx||this.prefs.music
    $('audio').innerHTML='<i data-icon="sound">'+icon(audible?'sound':'mute')+'</i>'
    $('audio').setAttribute('aria-label',audible?'静音':'开启声音')
    const m=modes[this.mode]
    $('modeIcon').src=asset(m.icon)
    $('modeTitle').textContent=this.friend?'影子挑战':m.title
    $('modeDesc').textContent=this.friend?timeLabel(this.friend.time)+' · '+NAMES[this.course]:
      ['duo','time'].includes(this.mode)?NAMES[this.course]:m.desc
    $('start').querySelector('span').textContent=this.mode==='cup'?'开始派对':this.mode==='time'?'开始挑战':this.mode==='duo'?'双人开跑':'开始对决'
  }
  toast(message){
    const el=$('toast')
    el.textContent=message;el.classList.add('shown')
    clearTimeout(this.toastTimer)
    this.toastTimer=setTimeout(()=>el.classList.remove('shown'),2200)
  }
  challengeLink(){
    if(this.room.info||this.room.pending||this.room.deepLink())return
    if(!location.hash.startsWith('#bb'))return
    const r=verifyReplay(location.hash,Sim)
    if(!r){this.toast('挑战链接无效，请让好友重新分享');return}
    this.request=r;this.panels.challenge(r)
  }
  async share(hash){
    if(!hash){this.toast('完成一场计时挑战后即可分享');return}
    const base=location.protocol==='https:'?location.origin+location.pathname:publicURL
    const url=base+hash
    if(navigator.share&&this.input.touch){
      try{await navigator.share({title:'蹦蹦岛 · 影子挑战',text:'来追我的岛上纪录！',url});return}
      catch(e){if(e.name==='AbortError')return}
    }
    if(await this.copy(url))return
    this.beforeShare=this.panels.kind
    this.panels.share(url)
  }
  async copy(text){
    try{await navigator.clipboard.writeText(text);this.toast('挑战链接已复制');return true}
    catch{return false}
  }
  async fullscreen(){
    const d=document
    try{
      if(d.fullscreenElement||d.webkitFullscreenElement)await (d.exitFullscreen||d.webkitExitFullscreen).call(d)
      else await (d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen).call(d.documentElement)
      if(this.panels.kind==='settings')this.panels.settings()
    }catch{this.toast('当前浏览器不支持全屏')}
  }
  closePanel(){
    if(this.room.close())return
    const {panels:m}=this
    if(this.state==='result'&&m.kind==='result')return
    if(m.kind==='share'&&this.beforeShare==='records')return m.records()
    if(m.kind==='share'&&this.beforeShare==='result')return m.result(this.report)
    if(m.kind==='confirm')return m.pause()
    if(m.kind==='pause')return this.resume()
    m.close()
  }
  action(code){
    const [act,arg]=code.split(':'),v=Number(arg),m=this.panels,d=this.data
    if(this.state==='loading')return
    if(!['enter','start','pause','next','retry','pet'].includes(act))this.sound.play('click')
    switch(act){
      case 'enter':
        if(this.state==='lobby'&&!m.kind)this.action('start')
        else if(this.state==='result'&&m.kind==='result')this.action(this.mode==='cup'&&this.sim.result.won&&this.stage<2?'next':'retry')
        else if(this.state==='pause'&&m.kind==='pause')this.resume()
        break
      case 'room':this.room.action(arg);break
      case 'pet':this.lobby.pop();this.sound.play('cheer');break
      case 'profile':m.profile();break
      case 'rename':{
        const name=cleanName($('editName').value)
        if(!name){this.toast('请输入 1–8 个字的昵称');$('editName').focus();return}
        d.name=name;this.persist();m.close();break
      }
      case 'settings':m.settings();break
      case 'full':this.fullscreen();break
      case 'guide':m.guide();break
      case 'records':m.records();break
      case 'closet':m.closet();break
      case 'trailer':m.trailer();break
      case 'preview':m.closet(v);this.sound.play('select');break
      case 'equip':{
        const index=m.selectedSkin
        if(!d.unlocked.includes(index)){
          const cost=skins[index].cost
          if(cost>d.coins){this.toast('星币不足，参加比赛可获得星币');return}
          d.coins-=cost;d.unlocked.push(index);this.sound.play('unlock')
        }else this.sound.play('select')
        d.skin=index;this.lobby.setSkin(index);this.persist();m.close()
        this.toast('已穿戴「'+skins[index].name+'」');break
      }
      case 'audio':{
        const on=!(this.prefs.fx||this.prefs.music)
        if(!on)this.savedAudio=[this.prefs.fx,this.prefs.music]
        const [fx,music]=on?(this.savedAudio||[true,true]):[false,false]
        Object.assign(this.prefs,{fx,music})
        this.sound.settings(this.prefs);if(on)this.sound.play('select')
        this.persist();break
      }
      case 'toggle':
        this.prefs[arg]=!this.prefs[arg];this.sound.settings(this.prefs)
        if(arg==='assist'&&this.view)this.view.assist=this.prefs.assist
        if(arg==='fx'&&this.prefs.fx)this.sound.play('pop')
        this.persist();this.state==='pause'?m.pause():m.settings();break
      case 'quality':case 'control':
        this.prefs[act]=v;this.persist()
        this.input.refresh();this.state==='pause'?m.pause():m.settings();break
      case 'mode':m.choose();break
      case 'pick':m.selected=arg;m.choose(false);break
      case 'trial':m.selected='time';m.track=0;m.choose(false);break
      case 'course':m.track=v;m.choose(false);break
      case 'confirmType':
        this.mode=m.selected;this.course=m.track;this.friend=null
        this.refresh();m.close()
        if(this.mode==='duo'&&this.input.touch)this.toast('同屏双人需外接键盘，推荐横屏')
        break
      case 'accept':
        this.mode='time';this.course=this.request.stage;this.friend=this.request
        this.refresh();this.action('start');break
      case 'share':this.share(d.ghosts[v]);break
      case 'shareRun':this.share(this.runHash);break
      case 'copyLink':{
        const field=$('shareField');field.focus();field.select()
        this.copy(field.value).then(done=>{if(!done)this.toast('请长按或按 Ctrl+C 复制选中的链接')});break
      }
      case 'pause':
        if(this.state==='race')this.room.paused?this.room.unpause():this.pause()
        else if(m.kind)this.closePanel()
        break
      case 'close':this.closePanel();break
      case 'resume':this.resume();break
      case 'pausePanel':m.pause();break
      case 'askRestart':m.ask('restart');break
      case 'askQuit':m.ask('quit');break
      case 'start':case 'retry':case 'restart':
        this.begin(this.mode==='cup'?0:this.mode==='arena'?2:this.course)
        break
      case 'next':
        if(this.sim.result?.won&&this.stage<2)this.begin(this.stage+1)
        break
      case 'quit':this.home();break
    }
  }
  pause(){
    if(this.state!=='race')return
    if(this.room.live){
      if(!this.room.paused)this.room.pause()
      return
    }
    this.state='pause';this.input.enabled=false;this.input.reset()
    this.sound.pause(true);this.panels.pause()
  }
  resume(){
    if(this.state!=='pause')return
    this.panels.close();this.input.reset();this.input.enabled=true
    this.state='race';this.sound.pause(false);this.last=0
  }
  leave(){
    this.panels.close()
    this.hud?.clear();this.hud=null;this.view?.dispose();this.view=null
    this.sim=null;this.ghost=null;this.tape=null;this.replay=null;this.pacer=''
    this.sound.pause(false)
    document.activeElement?.blur()
    this.last=0
  }
  home(){
    if(this.room.info)this.room.reset()
    this.leave()
    this.state='lobby'
    for(const id of ['bay','lobby','sparkles'])$(id).hidden=false
    this.sound.music('lobby');this.refresh();this.resize()
    this.lobby.draw(0)
  }
  begin(stage){
    if(this.state==='loading')return
    this.leave();this.state='loading';this.stage=stage
    $('curtain').hidden=false;$('toast').classList.remove('shown')
    this.sound.play('start')
    this.sound.music(['race','sunset','final'][stage])
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      this.prepare(stage)
      this.frame(0)
      $('curtain').hidden=true
      this.last=0
    }))
  }
  prepare(stage,seed=(Math.random()*0xffffffff)>>>0){
    this.stage=stage
    for(const id of ['bay','lobby','sparkles'])$(id).hidden=true
    const online=this.room.live
    const trial=!online&&this.mode==='time'
    if(online)seed=this.room.info.seed
    if(trial){
      this.replay=this.friend||(this.prefs.pace?verifyReplay(this.data.ghosts[stage],Sim):null)
      if(this.replay&&this.replay.stage!==stage)this.replay=null
      this.pacer=this.friend?'好友影子':'个人最佳'
      if(!this.replay&&this.prefs.pace){
        this.replay=verifyReplay(coaches[stage],Sim)
        this.pacer='领跑员'
      }
      if(this.replay){this.ghost=new Sim(this.replay.options);seed=this.replay.seed}
      this.tape=new Recorder({stage,seed,skin:this.data.skin})
    }
    this.sim=new Sim({stage,mode:online?'time':this.mode,seed,skins:[this.data.skin],names:[this.data.name]})
    this.ghostStep=0
    const stageState=online?this.room.prepare(this.sim):this.sim
    const quality=this.prefs.quality?this.prefs.quality-1:(this.input.touch?1:2)
    this.view=this.renderer?new RaceView(this.renderer,stageState,quality,this.ghost):new Lite.LiteRace(this.ctx,stageState,quality,this.ghost)
    this.view.assist=this.prefs.assist
    this.hud=new Hud($('hud'),stageState,this.input,this.ghost,this.pacer,this.replay)
    this.state='race';this.acc=0;this.elapsed=0;this.pre=online?Math.max(0,(this.room.info.startAt-this.room.clock())/1000):3
    this.frames=0;this.spent=0;this.skipFrames=5
    this.resize()
    this.sound.play('tick')
  }
  step(cmd,second){
    const {sim}=this
    if(this.ghost&&!this.ghost.result)this.ghost.step(this.replay.input(this.ghostStep++))
    sim.step(this.tape?this.tape.push(cmd):cmd,second)
    for(const e of sim.events){
      this.view.react(e)
      this.hud.event(e)
      if(e.id<1||sim.mode==='duo')this.sound.play(e.type,sim.mode==='duo'?(e.id===0?-.44:.44):0)
    }
    if(sim.result)this.finish()
  }
  finish(){
    const {sim,data:d,stage}=this
    const mode=this.room.live?'room':this.mode
    const p=sim.players[0],won=sim.result.won
    const champion=stage===2&&won
    const duo=mode==='duo'
    const earned=duo?sim.players[0].coins+sim.players[1].coins:p.coins
    const reward=earned+(champion?32:won?12:4)
    const xp=champion?60:won?32:12
    d.coins+=reward;d.xp+=xp;d.rounds++
    d.jumps+=p.jumpsMade;d.bumps+=p.bumps
    if(mode==='cup'&&stage<2&&won)d.qualified++
    if(champion)d.crowns++
    let record=false
    if(mode==='time'&&won){
      this.runHash=this.tape.finish()
      const score=Math.floor(sim.result.time*100+.0001)
      record=!d.records[stage]||score<d.records[stage]
      if(record){d.records[stage]=score;d.ghosts[stage]=this.runHash}
    }
    this.report={reward,xp,record}
    this.persist()
    this.input.reset();this.input.enabled=false
    this.state='finish';this.elapsed=0
    this.sound.music(won||duo&&sim.order[0].finished?'win':'lose')
    this.hud.cueText(champion?'夺冠！':duo&&sim.order[0].finished?'P'+(sim.order[0].id+1)+' 获胜！':won?'冲线！':'比赛结束',2)
    if(champion)this.sound.play('cheer')
    if(this.room.live)this.room.finished()
  }
  frame(dt){
    this.input.poll()
    if(this.state==='lobby'){
      if(!this.panels.kind||!dt)this.lobby.draw(dt)
      return
    }
    if(this.state==='race'){
      if(this.room.live)this.room.run()
      else if(this.pre>0){
        const was=Math.ceil(this.pre)
        this.pre=Math.max(0,this.pre-dt)
        if(Math.ceil(this.pre)!==was)this.sound.play(this.pre?'tick':'go')
      }else{
        this.acc+=dt
        while(this.acc+1e-10>=STEP&&!this.sim.result){
          this.acc-=STEP;this.step(this.input.read(0),this.input.duo?this.input.read(1):undefined)
        }
      }
    }
    if(this.state==='race'||this.state==='finish'){
      if(this.room.live)this.room.track.render(dt)
      this.view.render(dt,this.pre,this.prefs.calm)
      this.hud.update(this.pre,this.view)
      if(this.state==='finish'){
        this.elapsed+=dt
        if(this.elapsed>=1.17){
          this.state='result';this.room.live?this.room.result():this.panels.result(this.report)
        }
      }
    }
  }
  autoQuality(dt){
    if(this.state!=='race'||this.prefs.quality||!dt||!this.renderer)return
    if(this.skipFrames>0){this.skipFrames--;return}
    this.spent+=dt;this.frames++
    if(this.spent>1.3&&this.frames>6){
      const fps=this.frames/this.spent,prev=this.automaticScale
      this.automaticScale=clamp(prev*(fps<23?.78:fps<34?.88:fps>54?1.08:1),.53,1)
      if(this.automaticScale!==prev){this.resize();this.skipFrames=3}
      this.spent=0;this.frames=0
    }
  }
  run(){
    const loop=t=>{
      const dt=this.last?Math.max(0,(t-this.last)*.001):0
      this.last=t
      this.autoQuality(dt)
      this.frame(Math.min(.15,dt))
      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }
}
