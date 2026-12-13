import { icon } from './icons.js'
import { DASH_COOLDOWN } from './sim.js'
import { asset, timeLabel } from './support.js'
const $=s=>document.getElementById(s)
const limit=(v,min=0,max=1)=>Math.min(max,Math.max(min,v))
const sticker=(name,cls='')=>`<img class="${cls}" alt="" src="${asset(name)}">`
const key=t=>`<kbd>${t}</kbd>`
const pace=(p,n)=>`<div id="pace-${n}" class="pace p${n}"><div class="runner">${sticker('face'+p.skin)}<b>${n===0?'P1':'P2'}</b></div><div class="fill"><i></i></div><em>0%</em></div>`
function markAt(el,point) {
  el.hidden=!point
  if(point)el.style.transform=`translate3d(${point.x}px,${point.y}px,0) translate(-50%,-100%)`
}
function numberIn(el,text){if(el.textContent!==String(text))el.textContent=text}
const heart=icon('heart')
const flag=sticker('flags')
export class Hud {
  constructor(root,sim,input,ghost,pacer,replay){
    this.root=root;this.sim=sim;this.input=input;this.ghost=ghost
    this.splits=replay?.splits
    const {map,players,mode,stage,quota}=sim
    const arena=this.arena=stage===2, trial=this.trial=mode==='time', duo=this.duo=mode==='duo'
    const online=this.online=mode==='room'
    const heading=online?'好友房':duo?'同屏双人':trial?'计时挑战':mode==='arena'?'星环对决':stage===2?'冠军决赛':'第 '+(stage+1)+' 轮'
    const goal=online?'同场竞速，用时最短获胜':arena?'躲转杆，跳光波，抢星币':trial?(ghost?`超越${pacer} · ${timeLabel(replay.time)}`:'刷新个人纪录，分享影子挑战'):duo?'两人同场，率先冲线获胜':`冲进前 ${quota} 名即可晋级`
    root.className=(arena?'arena ':trial?'trial ':duo?'duo ':'')+'active'
    root.innerHTML=`<div class="zoomlines"></div>
      <div class="stats">
       <div class="stageLabel">${sticker(arena?'crown':'flags')}<span>${map.name}</span></div>
       <div class="placement">
        ${trial?'<b id="progress">0%</b>':duo?'<b>1P</b> VS <b>2P</b>':'<b id="rank">1</b><span> / '+players.length+'</span>'}
        <span class="target">${online?'好友房 P'+(players[0].seat+1):arena?'争夺冠军':trial?'计时挑战':duo?'率先冲线':'前 '+quota+' 名晋级'}</span>
       </div>
       ${arena?'<div id="hearts">'+heart.repeat(3)+'</div>':''}
      </div>
      <div id="clockBar" class="clockBar">
       ${arena?'':duo?'':`<div class="scoreLine"><i id="scoreFill"></i>${players.slice(1).map((_,i)=>'<span class="dot" id="dot'+i+'"></span>').join('')}${ghost?'<span id="dotG" class="dot ghost"></span>':''}<span id="faceTick">${sticker('face'+players[0].skin)}</span>${flag}</div>`}
       <div class="timer"><i>◷</i><span id="time">00:00</span></div>
      </div>
      <div class="raceRight">
        ${duo?'':`<div class="scoreCoin">${sticker('coin')}<span id="coins">0</span></div>`}
        <button class="circle" data-do="pause" aria-label="暂停比赛">${icon('pause')}</button>
      </div>
      <div id="announce" role="status"></div>
      <div id="startSign">
        <b class="startTitle">${heading}</b>
        <span id="startGoal">${goal}</span>
      </div>
      <div id="countNum" class="counter">3</div>
      <span id="focusMark" class="focusMark">${online?'P'+(players[0].seat+1):duo?'P1':''}</span>
      ${online?players.slice(1).map((p,i)=>`<span id="remote${i}" class="guestMark">P${p.seat+1}</span>`).join(''):''}
      ${ghost?`<span id="ghostMark" class="focusMark">${pacer}</span>`:''}
      ${duo?`<span id="focusMark2" class="focusMark">P2</span>
        <div class="divider"></div>${pace(players[0],0)}${pace(players[1],1)}
        <div class="duoHint k0">${key('WASD')} 移动 ${key('空格')} 跳跃 ${key('左 Shift')} 冲刺 <span id="cd0"></span></div>
        <div class="duoHint k1">${key('↑ ↓ ← →')} 移动 ${key('回车')} 跳跃 ${key('右 Shift')} 冲刺 <span id="cd1"></span></div>`:`
        <div class="movezone"></div>
        <div class="pad"><i class="thumb"></i></div>
        <div class="keyboard">${key('W A S D')}<span>移动</span></div>
        <div class="actions">
          <button data-act="dash" class="dash" aria-label="冲刺"><span class="cdMask"></span><i>${icon('dash')}</i><strong id="cooldown"></strong><span class="actionText">冲刺</span>${key('Shift')}</button>
          <button data-act="jump" class="jump" aria-label="跳跃"><i>${icon('jump')}</i><span class="actionText">跳跃</span>${key('空格')}</button>
        </div>
      `}
      ${online?'<div id="networkStatus" class="helper" hidden></div>':''}
      <div id="helper" class="helper"></div>`
    this.counter=$('countNum')
    this.cue=$('announce')
    this.cueUntil=-1;this.hintUntil=-1
    this.lastShown=''
    this.zoom=root.querySelector('.zoomlines')
    this.prevCoins=0;this.hints=new Set()
    this.progress=duo?[]:players.slice(1).map((p,i)=>$('dot'+i))
    root.hidden=false
    input.bind(root,duo)
    if(!arena&&!duo)this.hint(input.showTouch?'左手摇杆移动，右手跳跃、冲刺':'按住 W 或 ↑ 前进，空中可再跳一次',3)
    if(arena)this.hint('守住 3 颗心，抢星币！',3.5)
  }
  cueText(message,seconds=.78,bad=false){
    this.cueUntil=this.sim.time+seconds
    this.cue.className=bad?'red':''
    this.cue.hidden=false;this.cue.textContent=message
  }
  hint(message,seconds=1.62){
    this.hintUntil=this.sim.time+seconds
    $('helper').textContent=message
  }
  event(e){
    if(e.id>0&&!this.duo)return
    switch(e.type){
      case 'coin':if(!this.duo)$('coins').parentElement.animate?.([{transform:'scale(1.19)'},{transform:'scale(1)'}],{duration:230});break
      case 'hit':if(this.sim.time>1.2&&!this.duo)this.cueText('撞晕啦！',.52,true);break
      case 'danger':this.cueText('光波来袭！',.99,true);break
      case 'checkpoint':{
        if(this.duo)break
        const checkpoint='存档点 '+e.index+' / '+this.sim.map.checkpoints.length
        const split=this.splits?.[e.index-1]
        if(split!=null){
          const diff=Math.round((this.sim.time-split)*60)
          const gap=diff?(diff<0?'快 ':'慢 ')+(Math.abs(diff)/60).toFixed(2)+' 秒':'持平'
          this.cueText(checkpoint+' · '+gap,1.45,diff>0)
        }else this.cueText(checkpoint,.84)
        break
      }
      case 'fall':if(!this.duo)this.cueText(this.arena?'落水 −1':'泡泡救援',.76,true);break
      case 'respawn':if(!this.arena&&!this.duo)this.hint(e.assist?'泡泡带你上岸，继续冲！':'靠近边缘起跳，空中再跳一次',1.87);break
      case 'bounce':if(!this.duo)this.cueText('弹力起飞！',.56);break
      case 'finish':if(this.duo&&this.sim.finished===1)this.cueText('P'+(e.id+1)+' 率先冲线！',1.45);break
    }
  }
  update(pre,view){
    const {sim,root,arena,trial,duo}=this,{players:ps,time,map}=sim,p=ps[0]
    const line=limit(p.s/map.length)
    const sec=sim.limit-time
    const countdown=pre>0?Math.ceil(pre):time<.78?'GO!':''
    if(this.lastShown!==countdown){
      this.lastShown=countdown
      this.counter.hidden=!countdown
      this.counter.textContent=countdown
      this.counter.classList.toggle('go',countdown==='GO!')
      this.counter.animate?.([{transform:'scale(1.4) rotate(-7deg)',opacity:0},{transform:'scale(.89) rotate(-4deg)',opacity:1,offset:.33},{transform:'scale(1) rotate(-4deg)',opacity:1}],{duration:283,easing:'ease-out'})
    }
    $('startSign').hidden=pre<=.04
    this.cue.hidden=time>this.cueUntil||pre>.03
    if(!arena&&!duo){
      if(p.grounded&&time>3){
        const deck=map.platforms[p.platform]
        const d=deck.to-p.s
        if(d>1.3&&d<Math.max(5.1,Math.min(7,p.vs*.57))&&p.s<map.length-4&&!this.hints.has(deck.id)&&!map.pads.some(pad=>pad.type==='spring'&&pad.pid===deck.id&&Math.abs(pad.x-p.x)<pad.w/2)){
          this.hint('靠近边缘，连跳两次',.81);this.hints.add(deck.id)
        }
      }
      $('scoreFill').style.width=100*line+'%'
      $('faceTick').style.left=100*line+'%'
      this.progress.forEach((n,i)=>n.style.left=limit(ps[i+1].s/map.length)*100+'%')
      if(this.online){
        const home=view.markers[0]
        this.progress.forEach((dot,i)=>{
          const other=view.markers[i+1]
          const show=other&&other.y>72&&other.y<innerHeight*.86&&(!home||Math.hypot(other.x-home.x,other.y-home.y)>51)
          markAt($('remote'+i),show?other:null)
          dot.hidden=ps[i+1].out
        })
      }
      if(this.ghost){
        $('dotG').style.left=limit(this.ghost.players[0].s/map.length)*100+'%'
        markAt($('ghostMark'),view.ghostMarker)
      }
    }
    $('helper').hidden=time>this.hintUntil||pre>.04
    const clock=trial?timeLabel(time):timeLabel(Math.ceil(Math.max(0,sec)),false)
    numberIn($('time'),clock)
    $('clockBar').classList.toggle('urgent',!trial&&sec<10)
    if(!duo){
      if(trial)numberIn($('progress'),Math.min(100,Math.floor(line*100))+'%')
      else numberIn($('rank'),p.rank)
      numberIn($('coins'),p.coins)
      const cd=p.cooldown
      const dash=root.querySelector('.dash')
      dash.style.setProperty('--remain',(360*cd/DASH_COOLDOWN)+'deg')
      dash.classList.toggle('cooling',cd>0)
      numberIn($('cooldown'),cd>0?cd.toFixed(1):'')
      if(arena)Array.from($('hearts').children).forEach((c,i)=>c.classList.toggle('empty',i>=p.lives))
      this.zoom.style.opacity=(!this.input.prefs.calm&&(p.dash||p.boost))?.75:0
    }else{
      for(const b of ps){
        const panel=$('pace-'+b.id),dist=limit(b.s/map.length)
        panel.querySelector('.fill i').style.width=dist*100+'%'
        numberIn(panel.querySelector('em'),b.finished?timeLabel(b.time):Math.floor(100*dist)+'%')
        numberIn($('cd'+b.id),b.cooldown?b.cooldown.toFixed(1):'')
      }
      markAt($('focusMark2'),view.markers[1])
    }
    markAt($('focusMark'),view.markers[0])
  }
  clear(){this.root.hidden=true;this.root.innerHTML='';this.input.restart()}
}
