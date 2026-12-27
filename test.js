const allocate=require('./allocate'), assert=require('node:assert/strict')
let seed=2712, wins=0, lift=0
const draw=n=>(seed=seed*16807%2147483647)%n
for(let i=0;i<1000;i++){
  const a=1+draw(100), p=Array.from({length:3},()=>({limit:draw(31),rate:draw(3)}))
  const r=allocate(a,p), diff=r.total-allocate(a,p,true).total
  assert.equal(r.gifts.reduce((x,y)=>x+y),a)
  const oracle=p.flatMap(x=>Array(x.limit).fill(x.rate)).sort((x,y)=>y-x).slice(0,a)
  assert.equal(r.total,oracle.reduce((x,y)=>x+y,a))
  assert(diff>=0)
  wins+=Number(diff>0)
  lift+=diff
}
for(const x of [0,101,NaN,1.5]) assert.throws(()=>allocate(x,[]))
console.log({wins,lift})
