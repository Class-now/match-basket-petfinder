function allocate(amount, pools, equal=false) {
  if (!Number.isInteger(amount) || amount<1 || amount>100) throw RangeError("Use whole RM 1–100")
  const gifts = pools.map(()=>0)
  for(let i=0;i<amount;i++){
    let best=i%pools.length
    const gain=j=>gifts[j]<pools[j].limit?pools[j].rate:0
    if(!equal) pools.forEach((_,j)=>{if(gain(j)>gain(best)) best=j})
    gifts[best]++
  }
  const bonus=pools.map((p,j)=>Math.min(gifts[j],p.limit)*p.rate)
  return {gifts,bonus,total:amount+bonus.reduce((a,b)=>a+b,0)}
}
if(typeof module!=="undefined") module.exports=allocate
