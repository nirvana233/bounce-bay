import qr from 'qrcode-generator'
import {icon} from './icons.js'
import {NAMES} from './maps.js'
import {asset,img,$,timeLabel} from './support.js'
import {FriendTrack,snapshot,standings} from './remote.js'

const ok=(action,text,disabled=false)=>`<button class="gold okay" data-do="room:${action}"${disabled?' disabled':''}><b>${text}</b></button>`
const button=(action,text,cls='primary')=>`<button class="${cls}" data-do="room:${action}">${text}</button>`
const accessRule=/^[A-Z0-9]{7}$/
const randomId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
const slot=s=>'P'+(s+1)
const storage=code=>'bb-room.'+code
const link=code=>location.origin+location.pathname+'#room-'+code
const complete=d=>d.members.every(p=>p.dnf||p.finish!=null)
const routes=(stage,what)=>`<div class="routes">${[0,1].map(i=>button(what+i,
  `<img alt="" src="${asset('map'+i)}"><span>${NAMES[i]}</span>`,'route '+(stage===i?'chosen':''))).join('')}</div>`
function saved(code){try{return sessionStorage.getItem(storage(code))}catch{}}
function remember(code,key){try{if(key)sessionStorage.setItem(storage(code),key);else sessionStorage.removeItem(storage(code))}catch{}}
function inviteCanvas(code){
  const canvas=$('roomQR')
  if(!canvas)return
  const q=qr(0,'M')
  q.addData(link(code));q.make()
  const n=q.getModuleCount(),w=n+8
  canvas.width=canvas.height=w*7
  const c=canvas.getContext('2d')
  c.fillStyle='white';c.fillRect(0,0,w*7,w*7);c.fillStyle='#0c2c62'
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))c.fillRect((j+4)*7,(i+4)*7,7,7)
}
async function send(body,keepalive=false){
  const ctl=new AbortController()
  const timeout=setTimeout(()=>ctl.abort(),7500)
  try{
    const r=await fetch('/api/party',{method:'POST',headers:{'Content-Type':'application/json'},
      cache:'no-store',body:JSON.stringify(body),signal:ctl.signal,keepalive})
    if(!(r.headers.get('content-type')||'').includes('application/json'))throw Error('unavailable')
    const v=await r.json()
    if(!v.ok){
      const err=new Error(String(v.error||'未连接到房间').slice(0,45))
      err.status=r.status
      throw err
    }
    if(!accessRule.test(v.code)||!Array.isArray(v.members)||v.members.length>4)throw Error('bad response')
    return v
  }finally{clearTimeout(timeout)}
}
export class Rooms {
  constructor(game){
    this.game=game;this.panels=game.panels
    this.available=document.documentElement.dataset.rooms==='yes'
    this.generation=0;this.live=false;this.pending=false;this.rtt=Infinity;this.error=''
    $('friendBtn').hidden=!this.available
  }
  deepLink(){
    const match=location.hash.toUpperCase().match(/^#ROOM-([A-Z0-9]{7})$/)
    if(!match||!this.available)return false
    if(!this.info&&!this.pending)this.offer(match[1])
    return true
  }
  offer(code){
    const back=!!saved(code)
    this.panels.open('setup',back?'返回好友房':'好友邀请',`
      <div class="duetFaces">${img('face0')}${img('face1')}</div>
      <h3>${back?'在这台设备继续':'朋友邀你来一场海岛竞速'}</h3>
      <div class="codeTicket">房间码 <strong class="codePlate">${code}</strong></div>
      <input type="hidden" id="roomCode" value="${code}">
      <div class="row">${ok('join',back?'返回房间':'加入房间')}</div>
      <p id="roomNotice" class="note statusRoom" role="status">仅展示玩家编号和装扮，不显示昵称。</p>
      ${button('show','创建或加入其他房间','textbtn')}`,'pad',true,'invited')
  }
  setup(stage=0,code=''){
    if(!this.available||this.info)return
    this.stage=stage
    this.panels.open('setup','好友房',`
      <p class="explain">2–4 人跨设备竞速，各自躲开障碍，用时最短获胜。</p>
      ${routes(stage,'course')}
      <div class="row">${ok('make','创建房间')}</div>
      <div class="roomLine"><span>或输入朋友的房间码</span></div>
      <div class="joinRow"><input type="text" inputmode="text" autocapitalize="characters" spellcheck="false" aria-label="七位房间码"
        placeholder="7 位房间码" id="roomCode" autocomplete="off" maxlength="16">
        ${button('join','加入')}</div>
      <p class="note statusRoom" id="roomNotice" role="status">房间使用玩家编号和装扮，不展示昵称。</p>`,'pad')
    const input=$('roomCode')
    input.value=code
    input.addEventListener('keydown',e=>{
      if(e.isComposing)return
      if(e.key==='Enter')this.action('join')
      if(e.key==='Escape')this.close()
    })
    input.addEventListener('input',()=>{
      input.value=input.value.toUpperCase().replace(/[^0-9A-Z]/g,'').slice(0,7)
    })
    if(code)requestAnimationFrame(()=>{if(input.isConnected)input.scrollIntoView({block:'nearest'})})
  }
  action(what){
    if(this.switching)return
    if(what==='rematch')return this.rematch(this.info.stage)
    if(what==='map0'||what==='map1')return this.rematch(+what.slice(-1))
    if(what==='scores')return this.result()
    if(what==='again')return this.nextRoom()
    if(what==='check'){
      this.watchUntil=performance.now()+60000
      this.updateResult()
      this.request('sync');return
    }
    if(what==='show'){
      if(this.pending||this.info)return
      if(/^#room-/i.test(location.hash))this.reset()
      return this.setup()
    }
    if(what==='course0'||what==='course1')return this.setup(+what.slice(-1),$('roomCode').value)
    if(what==='join'||what==='make'){
      const create=what==='make',code=$('roomCode').value.trim().toUpperCase()
      if(!create&&!accessRule.test(code)){
        $('roomNotice').textContent='请输入 7 位房间码'
        $('roomCode').focus()
        return
      }
      const id=create?'create.'+this.stage:'join.'+code
      if(this.pending)return
      if(this.retry?.id!==id)this.retry={id,requestId:randomId()}
      return this.request(create?'create':'join',{...(create?{stage:this.stage}:{code,key:saved(code)||undefined}),
        skin:this.game.data.skin,requestId:this.retry.requestId})
    }
    if(what==='leave'){
      if(this.live)this.game.home()
      else{this.reset();this.panels.close()}
      return
    }
    if(what==='invite')return this.invite()
    if(what==='back')return this.showWait()
    if(what==='start')this.request('start')
    if(what==='toggle')this.request('sync',{ready:!this.me?.ready})
    if(what==='resume')this.unpause()
  }
  async invite(){
    const url=link(this.info.code)
    if(navigator.share&&this.game.input.touch){
      try{await navigator.share({title:'蹦蹦岛 · 好友房',text:'一起跑一场'+NAMES[this.info.stage]+'！',url});return}
      catch(e){if(e.name==='AbortError')return}
    }
    try{await navigator.clipboard.writeText(url);this.game.toast('邀请链接已复制')}
    catch{
      if(this.panels.kind!=='waiting')return
      const u=$('inviteUrl');u.hidden=false;u.value=url;u.focus();u.select()
      this.game.toast('请复制选中的链接，或让朋友扫码入房')
    }
  }
  close(){
    if(this.switching)return true
    if(this.panels.kind==='runback'){this.result();return true}
    if(this.pending&&this.panels.kind==='setup'){
      this.reset();this.panels.close();return true
    }
    if(this.panels.kind==='setup'){this.reset();this.panels.close();return true}
    if(this.panels.kind==='roomPause'){this.unpause();return true}
    if(this.panels.kind==='roomResult')return true
    if(this.panels.kind==='leaveRoom'){this.showWait();return true}
    if(this.info&&this.panels.kind==='waiting'){
      const host=this.info.seat===0
      this.panels.open('leaveRoom',host?'解散房间？':'退出房间？',
        `<p class="explain">${host?'房间里的朋友也会回到大厅。':'可以在开赛前用房间码重新加入。'}</p>
        <div class="row">${button('back','取消')}${ok('leave',host?'解散':'退出')}</div>`)
      return true
    }
    return false
  }
  reset(){
    const info=this.info
    this.generation++
    clearTimeout(this.timer)
    this.timer=null;this.info=null;this.track=null;this.retry=null
    this.live=false;this.pending=false;this.queued=null;this.dropped=false;this.paused=false
    this.watchUntil=0;this.switching=false;this.againId=null;this.nextState=''
    this.lastOK=0;this.summary=null;this.offset=null;this.rtt=Infinity;this.error=''
    if(info){
      remember(info.code,null)
      if(!this.meEnded||(!info.seat&&!info.nextCode))send({op:'leave',code:info.code,key:this.key},true).catch(()=>{})
    }
    this.key=null;this.meEnded=false
    if(/^#room-/i.test(location.hash))try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
  }
  clock(){return performance.now()+this.offset}
  get me(){return this.info?.members?.find(p=>p.seat===this.info.seat)}
  seat(next,key){
    this.key=key
    remember(next.code,key)
    // Only the invitation is public. Reloading the same tab keeps its seat.
    try{history.replaceState(null,'','#room-'+next.code)}catch{}
  }
  async request(op,fields={}){
    if(this.pending){
      if(op==='start'||fields.ready!=null||fields.dnf||fields.finish!=null)this.queued=[op,fields]
      return
    }
    const gen=this.generation
    clearTimeout(this.timer);this.pending=true
    const info=this.info
    if(!info){
      $('roomNotice').textContent='正在连接…'
      document.querySelectorAll('.dlg-setup .inside button').forEach(o=>o.disabled=true)
    }
    const start=performance.now()
    let body={op,...(info?{code:info.code,key:this.key}:{}),...fields}
    if(this.live&&op==='sync'&&this.track){
      const sim=this.game.sim
      if(sim&&!sim.result&&sim.time>0)body.pose=snapshot(sim)
      else if(sim?.result&&!this.meEnded)Object.assign(body,sim.result.won?{finish:sim.result.time}:{dnf:true})
    }
    try{
      const next=await send(body)
      if(gen!==this.generation){
        if(!info&&next.key&&!next.startAt)send({op:'leave',code:next.code,key:next.key},true).catch(()=>{})
        return
      }
      const end=performance.now()
      const delay=end-start
      if(this.offset==null||(!this.live&&delay<this.rtt)){
        this.offset=next.now-(end+start)*.5;this.rtt=delay
      }
      this.lastOK=end
      this.error=''
      if(!this.key)this.seat(next,next.key||fields.key)
      this.info=next;this.retry=null
      this.meEnded=!!(this.me?.dnf||this.me?.finish!=null)
      if(!this.live){
        if(next.startAt){
          if(this.meEnded||this.clock()-next.startAt>7000){
            this.game.toast(this.meEnded?'这一局已经结束':'错过了起跑，请重新创建房间')
            this.reset();this.panels.close();return
          }
          this.live=true
          this.queued=null
          this.game.begin(next.stage)
        }else if(this.panels.kind!=='leaveRoom'){
          if(this.panels.kind!=='waiting')this.showWait()
          else this.updateWait()
        }
      }else{
        this.track?.update(next)
        if(this.meEnded&&next.seat&&complete(next)&&!this.watchUntil)this.watchUntil=end+60000
        this.updateResult()
      }
    }catch(e){
      if(gen!==this.generation)return
      const msg=e.status?e.message:'连接失败，请检查网络后重试'
      if(!this.info){
        const note=$('roomNotice')
        if(note)note.textContent=msg
        document.querySelectorAll('.dlg-setup .inside button').forEach(o=>o.disabled=false)
        if(fields.key&&[401,403,404,410].includes(e.status)){
          remember(fields.code,null)
          const label=this.panels.root.querySelector('[data-do="room:join"] b')
          if(label)label.textContent='重新加入'
        }
      }else if(!this.live){
        if([401,403,404,410].includes(e.status)){
          this.game.toast(msg)
          this.reset();this.panels.close()
        }else{
          this.error=msg;this.updateWait()
        }
      }else{
        this.error='网络延迟，正在重连'
        if([401,403,404,410].includes(e.status)||performance.now()-this.lastOK>25500){
          this.dropped=true;this.error='已断线，本局仅保留本地成绩'
          this.updateResult()
        }
      }
    }finally{
      if(this.generation===gen){
        this.pending=false
        const queue=this.queued;this.queued=null
        const over=this.meEnded&&this.info&&complete(this.info)
        const watching=over&&this.info.seat&&!this.info.hostGone&&!this.info.nextCode&&performance.now()<this.watchUntil
        if(this.info&&(!over||watching)&&!this.dropped){
          const wait=queue?0:this.error?1750:watching?1600:this.live?(this.meEnded?1350:440):1300
          this.timer=setTimeout(()=>queue?this.request(...queue):this.request('sync'),wait)
        }
      }
    }
  }
  showWait(){
    const d=this.info
    const host=d.seat===0
    this.panels.open('waiting',NAMES[d.stage]+' · 好友房',`
      <div class="roomEntry">
        <canvas id="roomQR" aria-label="扫码加入好友房"></canvas>
        <div><span>扫码或输入房间码</span><strong class="codePlate">${d.code}</strong>
        ${button('invite',icon('share')+' 分享邀请链接','textbtn')}</div>
      </div>
      <input id="inviteUrl" hidden aria-label="房间邀请链接" readonly>
      <div class="roomRoster" id="roomRoster"></div>
      <div class="row">${ok(host?'start':'toggle',host?'开始比赛':'准备',host)}</div>
      <p class="note statusRoom" id="roomNotice" role="status"></p>`,'pad')
    inviteCanvas(d.code)
    this.roster=''
    this.updateWait()
  }
  updateWait(){
    const d=this.info
    if(!d||this.panels.kind!=='waiting')return
    const sig=d.members.map(m=>[m.seat,m.skin,+m.ready].join('-')).join('/')
    if(this.roster!==sig){
      this.roster=sig
      $('roomRoster').innerHTML=Array.from({length:4},(_,i)=>{
        const who=d.members.find(m=>m.seat===i)
        return who?`<div class="seat ${i===d.seat?'mine':''}"><div>${img('face'+who.skin)}</div>
          <b>${slot(i)}${i===d.seat?' · 我':''}</b><small class="${who.ready?'ready':''}">${i===0?'房主':who.ready?'已准备':'准备中'}</small></div>`:
          '<div class="seat spare"><div>+</div><b>空位</b></div>'
      }).join('')
    }
    const host=d.seat===0,need=d.members.length<2,ready=!need&&d.members.every(m=>m.ready)
    const action=this.panels.root.querySelector('.okay')
    action.disabled=host&&!ready
    action.firstElementChild.textContent=host?'开始比赛':this.me?.ready?'取消准备':'准备'
    $('roomNotice').textContent=this.error||(need?'再邀请一位朋友就能开赛':host?(ready?'全员准备好了，出发吧！':'等所有玩家准备好再出发'):this.me?.ready?'已准备，等待房主开赛':'准备好后，房主就能开始比赛')
  }
  prepare(sim){
    this.track=new FriendTrack(sim,this.info)
    return this.track.view
  }
  run(){
    // Use elapsed wall time instead of summing rendered frame intervals. A
    // delayed callback, screen rotation, or open menu cannot stop a room clock.
    const app=this.game
    const target=(this.clock()-this.info.startAt)/1000
    const old=Math.ceil(app.pre)
    app.pre=Math.max(0,-target)
    if(Math.ceil(app.pre)!==old)app.sound.play(app.pre?'tick':'go')
    const count=Math.floor(60*Math.min(target,120.05)+1e-6)
    while(app.sim.frame<count&&!app.sim.result){
      app.step(this.paused||document.hidden||count-app.sim.frame>180?{}:app.input.read(0))
    }
    const status=$('networkStatus')
    if(status){
      status.textContent=this.error||''
      status.hidden=!this.error
    }
  }
  pause(){
    if(this.paused)return this.unpause()
    const g=this.game
    this.paused=true
    g.input.enabled=false;g.input.reset()
    this.panels.open('roomPause','好友竞速',`<p class="explain">比赛继续计时，离开将结束本局。</p>
      <div class="row">${button('leave','退出比赛')}${ok('resume','继续比赛')}</div>`)
  }
  unpause(){
    this.paused=false;this.panels.close()
    this.game.input.reset();this.game.input.enabled=true
  }
  finished(){
    this.paused=false
    this.panels.close()
    const r=this.game.sim.result
    if(!this.dropped)this.request('sync',r.won?{finish:r.time}:{dnf:true})
  }
  rematch(stage){
    if(!this.info||this.info.seat||!complete(this.info)||this.dropped)return
    this.nextStage=stage
    this.panels.open('runback','再比一局',`
      <p class="explain">选好赛道，在成绩页邀请朋友一起接着跑。</p>
      ${routes(stage,'map')}
      <div class="row">${button('scores','返回成绩')}${ok('again','邀请再赛')}</div>
      <p class="note statusRoom" id="roomNotice" role="status">已离开成绩页的朋友可用新房间码加入。</p>`,'flags')
  }
  async nextRoom(){
    const d=this.info
    if(!d||!complete(d)||this.dropped||this.switching)return
    const host=d.seat===0
    if(!host&&!accessRule.test(d.nextCode))return
    if(host&&this.panels.kind!=='runback')return
    const gen=this.generation,skin=this.game.data.skin
    this.switching=true
    clearTimeout(this.timer)
    this.againId=this.againId||randomId()
    const body=host?{op:'again',code:d.code,key:this.key,stage:this.nextStage}:
      {op:'join',code:d.nextCode,key:saved(d.nextCode)||undefined}
    const setBusy=busy=>this.panels.root.querySelectorAll('button').forEach(e=>e.disabled=busy)
    setBusy(true)
    $('roomNotice').textContent=host?'正在邀请朋友…':'正在加入下一局…'
    try{
      const start=performance.now()
      const next=await send({...body,skin,requestId:this.againId})
      const end=performance.now()
      if(gen!==this.generation)return
      if(next.startAt)throw Error('下一局已经开始了')
      // Switch rooms only after the server has secured our new seat. Leave
      // the completed scorecard intact if the invitation is no longer valid.
      this.info.nextCode=next.code
      this.game.home()
      this.seat(next,next.key||body.key)
      this.info=next
      this.offset=next.now-(end+start)*.5;this.rtt=end-start;this.lastOK=end
      this.showWait()
      this.timer=setTimeout(()=>this.request('sync'),1150)
    }catch(e){
      if(gen!==this.generation)return
      this.switching=false
      setBusy(false)
      $('roomNotice').textContent=e.status||e.message==='下一局已经开始了'?e.message:'连接失败，请重试'
    }
  }
  result(){
    const g=this.game,d=this.info,p=g.sim.players[0]
    this.summary='';this.nextState=''
    this.panels.open('roomResult',p.finished?'成功冲线！':'时间到！',`
      <h3>${NAMES[d.stage]} · ${slot(d.seat)} · 我</h3>
      <div id="roomScores"></div>
      <p class="note statusRoom" id="roomNotice" role="status"></p>
      <div class="loot">${img('coin','tinyAsset')} +${g.report.reward} <span>EXP +${g.report.xp}</span></div>
      <div id="roomActions" aria-live="polite"></div>`,p.finished?'cup':'flags',false,p.finished?'win':'lose')
    this.updateResult()
  }
  updateResult(){
    if(this.panels.kind!=='roomResult'||this.switching)return
    const d=this.info,players=standings(d.members)
    const board=players.map(m=>{
      const us=m.seat===d.seat
      const percent=Math.max(0,Math.min(100,Math.floor((m.pose?.[2]||0)/this.game.sim.map.length*100)))
      const label=m.finish!=null?timeLabel(m.finish):m.dnf?'未完赛':us?(this.dropped?'离线':'同步中'):percent+'%'
      return `<div class="scoreRow${us?' mine':''}"><i>${m.rank??'·'}</i>${img('face'+m.skin)}
        <b>${slot(m.seat)}${us?' · 我':''}</b><strong>${label}</strong></div>`
    }).join('')
    if(this.summary!==board){$('roomScores').innerHTML=board;this.summary=board}
    const all=complete(d)
    const local=this.game.sim.result
    const winners=players.filter(m=>m.rank===1).map(m=>slot(m.seat))
    const title=!winners.length?'所有选手均未完赛':winners.length===1?winners[0]+' 获得本局冠军！':winners.join('、')+' 并列冠军！'
    $('roomNotice').textContent=this.dropped?'连接中断 · 本地用时 '+timeLabel(local.time):
      this.error||(all?title:this.meEnded?'成绩已保存，可以先返回大厅':'正在同步本局成绩')
    const state=this.dropped||!all?'single':!d.seat?'host':d.nextCode?'guest':d.hostGone?'gone':
      performance.now()<this.watchUntil?'waiting':'idle'
    if(state!==this.nextState){
      this.nextState=state
      const back=button('leave','返回大厅')
      const actions=state==='host'?back+ok('rematch','再比一局'):
        state==='guest'?back+ok('again','加入下一局'):
        state==='idle'?back+ok('check','查看邀请'):ok('leave','返回大厅')
      const tips={guest:'房主邀你再比一局！',waiting:'等房主邀请再赛，或先回大厅',gone:'房主已离开',idle:'暂无新邀请'}
      $('roomActions').innerHTML=(tips[state]?`<p class="nextTip ${state}">${tips[state]}</p>`:'')+`<div class="row">${actions}</div>`
      if(state==='guest')this.game.sound.play('select')
    }
  }
}
