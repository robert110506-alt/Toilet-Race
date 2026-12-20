const el=id=>document.getElementById(id)
const ctx=document.querySelector('canvas').getContext('2d')
const panel=document.querySelector('article')
let s=Race.create(), running=false, best=Infinity, last=0
try {best=Number(localStorage.porcelainBest)||Infinity} catch {}
const held=new Set()
function start(){
  s=Race.create()
  panel.hidden=true
  running=true
  last=performance.now()
  el('go').blur()
}
el('go').onclick=start
el('use').onclick=()=>{if(running)Race.use(s)}
for(const id of ['left','right']){
  const b=el(id)
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);held.add(id)}
  b.onlostpointercapture=()=>held.delete(id)
}
window.onkeydown=e=>{
  if(e.code==='Space'){
    e.preventDefault()
    if(!e.repeat) running?Race.use(s):start()
  }
  held.add(e.code)
}
window.onkeyup=e=>held.delete(e.code)
window.onblur=()=>held.clear()
function box(x,y,w,h,color,r=0){
  ctx.fillStyle=color
  ctx.beginPath()
  ctx.roundRect(x,y,w,h,r)
  ctx.fill()
}
function oval(x,y,w,h,color){
  ctx.fillStyle=color
  ctx.beginPath()
  ctx.ellipse(x,y,w,h,0,0,Math.PI*2)
  ctx.fill()
}
function draw(){
  const offset=s.z*6%60
  box(0,0,480,660,'#0c486b')
  for(let i=0;i<8;i++)for(let j=-1;j<11;j++)
    box(i*60,j*60+offset,58,58,(i+j+Math.floor(s.z/10))%2?'#157c99':'#197491',4)
  for(const x of [19,451]){
    box(x,0,10,660,'#60fff1')
    for(let i=-1;i<12;i++)box(x,i*60+offset,10,30,'#123354')
  }
  for(const x of [170,310]) for(let i=-1;i<12;i++)box(x,i*60+offset,4,26,'#ffffff50')
  const line=535-(Race.finish-s.z)*6
  if(line>-40)for(let i=0;i<24;i++)for(let j=0;j<2;j++)
    box(i*20,line+j*20,20,20,(i+j)%2?'white':'#081833')
  for(const g of s.gates){
    const x=240+210*g.x,y=535-(g.z-s.z)*6
    if(y< -40 || y>710) continue
    oval(x,y+18,29,11,'#00264577')
    if(g.pickup){
      box(x-24,y-25,48,50,'#5524a9',10)
      box(x-22,y-26,44,45,'#ba74ff',9)
      box(x-16,y-22,32,4,'#ecd9ff',2)
      ctx.font='900 34px Arial'
      ctx.fillStyle='white'
      ctx.fillText('?',x-10,y+13)
    }else{
      box(x-26,y+6,52,16,'#a83a28',5)
      box(x-26,y+2,52,15,'#ff7635',5)
      for(let j=0;j<38;j++)box(x-19+j*.39,y+8-j,38-j*.78,2,j>12&&j<23?'#fff':'#ff922f')
    }
  }
  const x=240+s.x*210
  if(s.active)oval(x,535,49,62,s.active==='Shield'?'#65ffffaa':'#ceff4899')
  for(const d of [-1,1]){
    box(x+d*25-8,518,16,45,'#0a1a34',6)
    box(x+d*15-5,572,10,10+offset*.3,s.active==='Turbo'?'#ffcd36':'#91fafa',5)
  }
  oval(x,532,32,43,'#92c4e6')
  oval(x,527,30,40,'white')
  oval(x,527,21,30,'#203c67')
  oval(x,532,17,22,'#48dfec')
  oval(x-5,526,7,10,'#b2ffff')
  box(x-36,549,72,29,'#98bdda',7)
  box(x-36,545,72,25,'white',7)
  box(x+13,552,15,8,'#5c82a6',4)
  el('time').textContent=s.time.toFixed(2)+'s'
  el('distance').textContent=Math.floor(s.z)+' / 900m'
  el('status').textContent=s.slow?'SLOWED':s.active||Math.round(s.speed*3.6)+' km/h'
  el('best').textContent='BEST '+(isFinite(best)?best.toFixed(2)+'s':'—')
  el('use').disabled=!running||!s.item||s.cooldown>0
  el('use').textContent=(s.item||'Empty')+(s.cooldown?' · '+Math.ceil(s.cooldown)+'s':'')
}
function frame(now){
  let dt=Math.min(.25,(now-last)/1000)
  last=now
  if(running){
    const steer=Number(['right','ArrowRight','KeyD'].some(k=>held.has(k)))-
      Number(['left','ArrowLeft','KeyA'].some(k=>held.has(k)))
    while(dt>0){
      const tick=Math.min(dt,1/120)
      Race.step(s,tick,steer)
      dt-=tick
    }
    if(s.z>=Race.finish){
      running=false
      panel.hidden=false
      panel.querySelector('h2').textContent=s.time.toFixed(2)+'s'+(s.time<best?' • NEW BEST':'')
      panel.querySelector('p').textContent='Cones hit — '+s.hits+' • Try a cleaner line or save Turbo for a straight.'
      el('go').textContent='Race again'
      best=Math.min(best,s.time)
      try{localStorage.porcelainBest=best}catch{}
    }
  }
  draw()
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
