export const file=path=>window.BB_FILES?.[path]||path
export const asset=id=>file('assets/'+id+'.webp')
export const $=id=>document.getElementById(id)
export const img=(name,cls='')=>'<img alt="" class="'+cls+'" draggable="false" src="'+asset(name)+'">'
export function timeLabel(t,decimal=true){
  const v=Math.floor(t*100+.0001),ms=v%100,s=Math.floor(v/100)%60,m=Math.floor(v/6000)
  const str=n=>String(n).padStart(2,'0')
  return str(m)+':'+str(s)+(decimal?'.'+str(ms):'')
}
export const modes={
  cup:{title:'经典派对',desc:'12 人 · 3 轮淘汰',icon:'flags',explain:'和 11 名电脑选手同场竞技，闯过两场竞速和一场决赛。'},
  time:{title:'计时挑战',desc:'超越自己的影子',icon:'rocket',explain:'首跑可跟随领跑员，之后挑战个人最佳。通关后可分享影子链接。'},
  arena:{title:'星环对决',desc:'4 人 · 生存夺冠',icon:'crown',explain:'与 3 名电脑选手争夺星币。倒计时结束，先比生命再比星币。'},
  duo:{title:'同屏双人',desc:'本地分屏 · 共用键盘',icon:'pad',explain:'共用一副键盘，分屏比速度。先冲过终点的人获胜。'}
}
const clampInt=(n,cap=1e7)=>Number.isFinite(n)?Math.max(0,Math.min(cap,Math.round(n))):0
const key='bouncebay-v1'
const defaults={
  name:'海盐布丁',skin:0,unlocked:[0,1,2],coins:120,xp:0,rounds:0,crowns:0,qualified:0,
  jumps:0,bumps:0,records:[0,0],ghosts:['',''],prefs:{music:true,fx:true,quality:0,control:0,calm:false,assist:true,pace:true}
}
export function cleanName(name){
  return Array.from(name.replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069<>]/g,'').trim()).slice(0,8).join('')
}
export function readData(){
  const data=JSON.parse(JSON.stringify(defaults))
  data.prefs.calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  try{
    const saved=JSON.parse(localStorage.getItem(key))
    if(!saved||typeof saved!=='object')return data
    if(typeof saved.name==='string')data.name=cleanName(saved.name)||data.name
    for(let c of ['skin','coins','xp','rounds','crowns','qualified','jumps','bumps'])if(c in saved)data[c]=clampInt(saved[c])
    for(let i=0;i<2;i++){
      if(typeof saved.ghosts?.[i]==='string'&&saved.ghosts[i].length<20000)data.ghosts[i]=saved.ghosts[i]
      data.records[i]=clampInt(saved.records?.[i],12000)
    }
    if(Array.isArray(saved.unlocked))for(const n of [3,4,5,6,7])if(saved.unlocked.includes(n))data.unlocked.push(n)
    if(!data.unlocked.includes(data.skin))data.skin=0
    for(const [k,v]of Object.entries(saved.prefs||{})){
      if(['fx','music','calm','assist','pace'].includes(k))data.prefs[k]=!!v
      if(['control','quality'].includes(k))data.prefs[k]=clampInt(v,k==='quality'?3:2)
    }
  }catch{}
  return data
}
export function saveData(data){
  try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}
}
