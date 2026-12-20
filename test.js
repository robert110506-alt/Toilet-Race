const test=require('node:test')
const assert=require('node:assert/strict')
const Race=require('./engine')
test('steering stays on track',()=>{
  const s=Race.create()
  for(let i=0;i<100;i++) Race.step(s,.01,1)
  assert.equal(s.x,.86)
})
test('pickup grants turbo and cooldown prevents stacking',()=>{
  const s=Race.create(()=>0)
  s.z=59.9
  s.x=s.gates[1].x
  Race.step(s,.01,0)
  assert.equal(s.item,'Turbo')
  Race.use(s)
  s.item='Shield'
  Race.use(s)
  Race.step(s,.01,0)
  assert.equal(s.speed,42)
  assert.equal(s.item,'Shield')
  for(let i=0;i<500;i++) Race.step(s,.01,0)
  Race.use(s)
  assert.equal(s.active,'Shield')
})
test('shield absorbs one cone',()=>{
  const s=Race.create()
  s.item='Shield'
  Race.use(s)
  Race.step(s,1,0)
  assert.equal(s.hits,0)
  assert.equal(s.active,null)
})
test('a cone slows the racer once',()=>{
  const s=Race.create()
  Race.step(s,1,0)
  Race.step(s,.01,0)
  assert.equal(s.hits,1)
  assert.equal(s.speed,17)
})
test('clock stops exactly at finish',()=>{
  const s=Race.create()
  s.gates=[]
  for(let i=0;i<4000;i++) Race.step(s,.01,0)
  assert.equal(s.z,900)
  assert.ok(Math.abs(s.time-900/32)<1e-8)
})
