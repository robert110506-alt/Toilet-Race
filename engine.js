// Distances are metres. Lateral positions are in track units, from -1 to 1.
const Race = (() => {
  const finish = 900
  const items = ['Turbo','Shield','Grip']
  function create(random = Math.random) {
    const gates = []
    for (let i=1;i<=29;i++) {
      const lane = [-.67,0,.67][(i*7+Math.floor(i/4))%3]
      const pickup = i%4===2
      gates.push({z:i*30,x:lane,pickup,seen:false})
      if(i%5===0) gates.push({z:i*30,x:lane===0?.67:0,pickup:false,seen:false})
    }
    return {x:0,z:0,time:0,speed:30,item:null,active:null,duration:0,
      cooldown:0,slow:0,hits:0,gates,random}
  }
  function use(s) {
    if(!s.item || s.cooldown>0 || s.z>=finish) return
    s.active=s.item
    s.duration={Turbo:1.6,Shield:4,Grip:3}[s.item]
    s.cooldown=5
    s.item=null
  }
  function step(s,dt,steer) {
    if(s.z>=finish) return
    for(const key of ['slow','duration','cooldown']) s[key]=Math.max(0,s[key]-dt)
    if(!s.duration) s.active=null
    s.speed=s.slow?17:s.active==='Turbo'?42:32
    dt=Math.min(dt,(finish-s.z)/s.speed)
    s.time+=dt
    s.x=Math.max(-.86,Math.min(.86,s.x+steer*dt*(s.active==='Grip'?3.4:2.2)))
    s.z=Math.min(finish,s.z+s.speed*dt)
    for(const g of s.gates) {
      if(g.seen || g.z>s.z) continue
      g.seen=true
      if(Math.abs(g.x-s.x)>.23) continue
      if(g.pickup) {
        if(!s.item) s.item=items[Math.floor(s.random()*items.length)]
      } else if(s.active==='Shield') {
        s.active=null
        s.duration=0
      } else {
        s.hits++
        s.slow=1.15
      }
    }
  }
  return {create,step,use,finish}
})()
if(typeof module!=='undefined') module.exports=Race
