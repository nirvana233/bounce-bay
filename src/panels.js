import { asset,img,file,$,modes,cleanName,timeLabel } from './support.js'
import { icon } from './icons.js'
import { NAMES } from './maps.js'
import { skins } from './cast.js'

const command=(code,html,cls='primary',attr='')=>`<button type="button" class="${cls}" data-do="${code}" ${attr}>${html}</button>`
const ok=(code,title,attr='')=>command(code,'<b>'+title+'</b>','gold okay',attr)
const close=command('close',icon('close'),'circle x','aria-label="关闭"')
const line=(label,value)=>`<div class="dataLine"><span>${label}</span><strong>${value}</strong></div>`
const playerFace=(i,full=false)=>`<div class="badgePic" style="--hue:${skins[i].bg}">${img((full?'toy':'face')+i)}</div>`
const option=(label,values,selected,action)=>`<div class="settingsLine"><span>${label}</span><div class="seg">${values.map((name,i)=>command(action+':'+i,name,selected===i?'active':'','aria-pressed="'+(selected===i)+'"')).join('')}</div></div>`
const switcher=(label,enabled,code)=>`<div class="settingsLine"><span>${label}</span>${command('toggle:'+code,'<i></i>','switch'+(enabled?' on':''),'role="switch" aria-label="'+label+'" aria-checked="'+enabled+'"')}</div>`
const coin=img('coin','tinyAsset')
export class Panels {
  constructor(game){
    this.game=game;this.root=$('overlay');this.data=game.data
    this.kind='';this.lastFocus=null
    this.root.addEventListener('click',e=>{if(e.target===this.root)this.game.action('close')})
    document.addEventListener('keydown',e=>{
      if(e.key!=='Tab'||!this.kind)return
      const items=[...this.root.querySelectorAll('input:not(:disabled),button:not(:disabled),a[href],video')].filter(el=>el.offsetWidth)
      if(!items.length)return
      const which=items.indexOf(document.activeElement)
      if(which<0||(e.shiftKey?which===0:which===items.length-1)){
        e.preventDefault();items[e.shiftKey?items.length-1:0].focus()
      }
    })
  }
  open(kind,title,markup,bigIcon,canClose=true,extra=''){
    const n=this.root
    const first=!this.kind
    const scroll=n.querySelector('.inside')?.scrollTop||0
    const repeat=this.kind===kind
    if(first)this.lastFocus=document.activeElement
    this.kind=kind
    n.className='layer dlg-'+kind+' '+extra+(repeat?' stable':'')
    n.hidden=false
    n.innerHTML=`<div class="card" role="dialog" aria-modal="true" aria-label="${title}" tabindex="-1">
      <header>${bigIcon?img(bigIcon):''}<h2>${title}</h2>${canClose?close:''}</header>
      <div class="inside">${markup}</div></div>`
    $('lobby').inert=true;$('hud').inert=true
    n.querySelector('.card').focus({preventScroll:true})
    if(repeat)n.querySelector('.inside').scrollTop=scroll
  }
  close(){
    if(!this.kind)return
    if(this.kind==='trailer'){
      const vid=$('pvVideo')
      if(vid){vid.pause();vid.removeAttribute('src');vid.load()}
      this.game.sound.pause(false)
    }
    this.root.hidden=true;this.root.innerHTML='';this.kind=''
    $('lobby').inert=false;$('hud').inert=false
    if(this.lastFocus?.isConnected)this.lastFocus.focus({preventScroll:true})
  }
  choose(initial=true){
    const {game}=this
    if(initial){this.selected=game.mode;this.track=game.course}
    const key=this.selected
    const cards=Object.entries(modes).map(([mode,m])=>command('pick:'+mode,
      `${img(m.icon)}<span><strong>${m.title}</strong><small>${m.desc}</small></span><i>${mode===key?icon('check'):''}</i>`,
      'typeChoice '+(key===mode?'chosen':''),'aria-pressed="'+(key===mode)+'"')).join('')
    const routes=['time','duo'].includes(key)?`<div class="routes">${[0,1].map(i=>command('course:'+i,`<span>${NAMES[i]}</span>`,'route'+(this.track===i?' chosen':''),'style="background-image:url('+asset('map'+i)+')" aria-pressed="'+(this.track===i)+'"')).join('')}</div>`:''
    this.open('mode','选择玩法',`<div class="types">${cards}</div>
    <p class="explain">${modes[key].explain}</p>${routes}<div class="row">${this.game.room.available?command('room:show','好友房'):''}${ok('confirmType','选好啦')}</div>`,'pad')
  }
  closet(i=this.data.skin){
    const {data}=this
    const parts=skins.map((s,k)=>{
      const bought=data.unlocked.includes(k)
      return command('preview:'+k,`<div class="mini" style="--hue:${s.bg}">${img('toy'+k)}${!bought?'<em>'+icon('lock')+'</em>':''}${k===data.skin?'<em class="wearing">'+icon('check')+'</em>':''}</div><span>${s.name}</span>`,'outfit '+(i===k?'chosen':''),'aria-pressed="'+(i===k)+'"')
    }).join('')
    this.selectedSkin=i
    const sk=skins[i],bought=data.unlocked.includes(i)
    this.open('closet','岛民衣橱',`
      <div class="wardrobeHead">${coin} <b>${data.coins}</b> 星币</div>
      <div class="wardrobe">${parts}</div>
      <div class="row">${bought?ok(i===data.skin?'close':'equip',i===data.skin?'已穿戴':'穿戴'):ok('equip',coin+' '+sk.cost+' 解锁并穿戴')}</div>
      ${!bought&&sk.cost>data.coins?'<p class="note">还差 '+(sk.cost-data.coins)+' 枚星币，参加比赛来收集吧</p>':''}`,'shirt')
  }
  profile(){
    const {data:d}=this
    this.open('profile','我的名片',`<div class="nameedit">${playerFace(d.skin)}
      <label>岛民昵称<input id="editName" type="text" inputmode="text" autocomplete="off" aria-label="岛民昵称" maxlength="12" enterkeyhint="done" placeholder="1–8 个字"></label></div>
      ${line('当前等级','Lv. '+(1+Math.floor(d.xp/100)))}${line('本级经验',d.xp%100+' / 100')}
      <p class="note">昵称与游玩记录仅保存在当前浏览器</p>
      <div class="row">${ok('rename','保存')}</div>`)
    const input=$('editName');input.value=d.name
    input.addEventListener('keydown',e=>{if(!e.isComposing&&e.key==='Enter')this.game.action('rename');if(e.key==='Escape')this.game.action('close')})
  }
  records(){
    const d=this.data
    this.open('records','我的战绩',`<div class="shelf">
      <div>${img('crown')}<strong>${d.crowns}</strong>夺冠</div><div>${img('flags')}<strong>${d.rounds}</strong>完赛轮次</div><div>${img('cup')}<strong>${d.qualified}</strong>晋级</div>
      </div><h3>计时赛最佳纪录</h3>${[0,1].map(i=>line(NAMES[i],d.records[i]?timeLabel(d.records[i]/100)+command('share:'+i,icon('share'),'smallShare','aria-label="分享'+NAMES[i]+'挑战"'):'待挑战')).join('')}
      ${line('累计碰撞击退',d.bumps+' 次')}${line('累计起跳',d.jumps+' 次')}
      <div class="row">${ok('trial','挑战纪录')}</div>`,'cup')
  }
  guide(){
    this.open('guide','玩法指南',`<div class="tips">
      <article>${img('pad')}<div><h3>移动与二段跳</h3><p>电脑用 WASD 或方向键移动，空格跳跃。手机左手拖摇杆，右手点跳跃。空中再跳一次，跨越断桥。分段光圈表示保持当前方向的预计落点，靠近边缘时变橙色。</p></div></article>
      <article>${img('rocket')}<div><h3>翻滚冲刺</h3><p>按 Shift 或点闪电，冲刺撞开对手，穿过横杆和光波。每 3 秒可用一次。踩青色箭头加速，橙色弹板起飞。</p></div></article>
      <article>${img('flags')}<div><h3>经典派对</h3><p>12 名选手中有 11 名电脑对手。首轮前 8 名、第二轮前 4 名晋级。落水由泡泡救回，星币可解锁新装扮。</p></div></article>
      <article>${img('crown')}<div><h3>极光星环</h3><p>躲开横杆和扩散光波，在缩小的圆盘上抢星币。落水失去一颗心。坚持到最后，先比生命，生命相同再比星币。</p></div></article>
      <article>${img('cup')}<div><h3>计时与双人挑战</h3><p>计时赛首跑有领跑员带路。下次跟着自己的最佳影子，在存档点看时间差。通关后可分享挑战链接。电脑同屏双人共用一副键盘，P1 用 WASD、空格、左 Shift，P2 用方向键、回车、右 Shift。</p></div></article>
      ${this.game.room.available?`<article>${img('face1')}<div><h3>好友房</h3><p>大厅右侧点击好友房，建房后发邀请链接或让朋友扫码。2–4 人各用一台设备，所有人准备后开跑。与朋友之间不会碰撞，按冲线用时排名。</p></div></article>`:''}
    </div><div class="row">${ok('close','知道了')}</div>`,'guide')
  }
  settings(){
    const p=this.data.prefs
    const fs=document.fullscreenEnabled||document.webkitFullscreenEnabled
    this.open('settings','游戏设置',`
      ${switcher('背景音乐',p.music,'music')}${switcher('游戏音效',p.fx,'fx')}
      ${option('画质',['自动','流畅','高清','精致'],p.quality,'quality')}
      ${option('操作提示',['自动','键盘','触控'],p.control,'control')}
      ${switcher('显示预计落点',p.assist,'assist')}${switcher('计时赛领跑影子',p.pace,'pace')}${switcher('减少镜头晃动',p.calm,'calm')}
      ${fs?command('full',icon('full')+(document.fullscreenElement||document.webkitFullscreenElement?'退出全屏':'进入全屏'),'textbtn'):''}
      <div class="row">${ok('close','完成')}</div>`)
  }
  pause(){
    const p=this.data.prefs
    this.open('pause','比赛暂停',`<p class="note">${this.game.sim.map.name} · ${timeLabel(this.game.sim.time)}</p>
    ${switcher('背景音乐',p.music,'music')}${switcher('游戏音效',p.fx,'fx')}
    ${option('操作提示',['自动','键盘','触控'],p.control,'control')}
    ${switcher('显示预计落点',p.assist,'assist')}
    <div class="row">${ok('resume','继续比赛')}</div>
    <div class="row secondary">${command('askRestart',icon('retry')+(this.game.mode==='cup'?'重开派对':'重新开始'),'textbtn')}${command('askQuit',icon('home')+'返回大厅','textbtn')}</div>`)
  }
  ask(action){
    this.open('confirm',action==='quit'?'返回大厅？':'重新开始？',`<p class="explain">本轮未完成的成绩不会保存。${this.game.mode==='cup'?'下次将从第一轮开始。':''}</p><div class="row">${command('pausePanel','取消')}${ok(action,'确认')}</div>`)
  }
  share(url){
    this.open('share','分享挑战',`<p class="explain">把链接发给朋友，就能和你的影子同场竞速。</p>
     <input id="shareField" readonly aria-label="挑战链接"><div class="row">${ok('copyLink','复制链接')}</div>`,'rocket')
    const field=$('shareField');field.value=url;field.onfocus=()=>field.select()
  }
  challenge(r){
    this.open('challenge','收到影子挑战',`<div class="nameedit">${playerFace(r.skin)}<div><h3>${NAMES[r.stage]}</h3><strong>${timeLabel(r.time)}</strong></div></div>
    <p class="explain">好友的影子会和你一起出发。超越这次成绩，再把你的跑法分享回去！</p>
    <div class="row">${ok('accept','接受挑战')}</div>`,'flags')
  }
  trailer(){
    const vertical=innerHeight>innerWidth
    const suffix=vertical?'-portrait':''
    this.open('trailer','实机预告',`<video id="pvVideo" controls autoplay playsinline preload="auto" poster="${asset('poster'+suffix)}"></video>`,null,true,vertical?'vertical':'')
    const video=$('pvVideo')
    this.game.sound.pause(true)
    video.src=file('assets/bounce-bay'+suffix+'.mp4')
    video.play().catch(()=>{})
  }
  result(report){
    const {sim,mode,stage}=this.game
    const {result,players:ps}=sim
    const {won,rank}=result,p=ps[0],winner=sim.order[0]
    const duo=mode==='duo',trial=mode==='time',arena=stage===2
    const next=mode==='cup'&&stage<2&&won
    const title=duo?(winner.finished?'P'+(winner.id+1)+' 获胜！':'时间到！'):trial?(won?report.record?'新纪录！':'挑战完成':'时间到！'):next?'成功晋级！':won?'派对冠军！':arena?'对决结束':'本轮止步'
    const giveWin=duo?winner.finished:won
    const body=duo?ps.map(q=>line('P'+(q.id+1),q.finished?timeLabel(q.time):'未冲线')).join(''):
      trial?(line('本次用时',won?timeLabel(result.time):'未冲线')+line('个人最佳',this.data.records[stage]?timeLabel(this.data.records[stage]/100):'待挑战')+
      (this.game.replay?line(this.game.pacer==='个人最佳'?'上次最佳':this.game.pacer,timeLabel(this.game.replay.time)):'')):
      (line('本轮排名','第 '+rank+' 名 / '+ps.length)+
       (arena?line('剩余生命',p.lives+' / 3')+line('收集星币',p.coins+' 枚'):line('用时',timeLabel(result.time))))
    const action=next?'next':'retry'
    const nextTitle=next?(stage===0?'进入第二轮':'进入决赛'):duo?'再比一局':trial?'再次挑战':'再来一局'
    const earned=`<div class="loot">${coin} +${report.reward} <span>EXP +${report.xp}</span></div>`
    const confetti=Array.from({length:34},(_,i)=>`<i style="--x:${(i*53)%99}%;--n:${(i*11)%17};--c:${['#ffda16','#25e9ff','#ff5581','#79fc6b','#ea96ff'][i%5]}"></i>`).join('')
    this.open('result',title,`
      <div class="winner">${img('toy'+(duo?winner.skin:p.skin))}<div class="numbers"><h3>${sim.map.name}</h3>${body}${earned}</div></div>
      ${trial&&won?command('shareRun',icon('share')+' 分享影子挑战','textbtn'):''}
      <div class="row">${command('quit','返回大厅')}${ok(action,nextTitle)}</div>`,giveWin?next?'cup':trial?'rocket':'crown':'flags',false,(giveWin?'win':'lose'))
    if(giveWin)this.root.insertAdjacentHTML('beforeend','<div class="confetti">'+confetti+'</div>')
  }
}
