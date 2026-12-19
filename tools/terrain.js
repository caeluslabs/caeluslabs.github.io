// Draw the print at twice its display resolution, with a repeatable field of noise.
function landscape(canvas) {
  const w = canvas.width = 3000, h = canvas.height = 1500
  const ctx = canvas.getContext('2d')
  let seed = 135
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const noise = Float32Array.from({length:65536}, rand)
  const smooth = t => t*t*(3-2*t)
  const mix = (a,b,t) => a+(b-a)*t
  function sample(x,y) {
    const i = Math.floor(x), j = Math.floor(y)
    const a = smooth(x-i), b = smooth(y-j)
    const at = (n,m) => noise[(n+256*m)&65535]
    return mix(mix(at(i,j),at(i+1,j),a),mix(at(i,j+1),at(i+1,j+1),a),b)
  }
  function ridge(x,y) {
    let r=0, amp=1
    for(let i=0;i<7;i++){
      r+=amp*(.33-Math.abs(sample(x,y)*2-1))
      amp*=.53
      ;[x,y]=[1.65*x+1.21*y+5,1.65*y-1.21*x+3]
    }
    return r
  }
  const hill = (x,y) => Math.exp(-x*x-y*y)
  function surface(x,z) {
    const t=x+.09*z
    return .9+.27*z + .186*hill((x-.24)/.23,0)
        -.625*hill((t-.79)/.146,(z+.1)/.85)
        -.24*hill((x-1.03)/.148,(z+.35)/.58)
        -.16*hill((x-.57)/.11,(z+.45)/.55)
        -.2*hill((x-.94)/.23,(z-.57)/.34)
        -.13*hill((x-.49)/.13,(z-.49)/.44)
        -.075*Math.cos(11*x+3*z)
        -(.035+.065*smooth(Math.min(1,x*1.45)))*ridge(8*t+z,z*2.55)
  }
  ctx.fillStyle = '#f7faff'
  ctx.fillRect(0,0,w,h)
  const step = 7.5
  const last = new Float64Array(w/step+1)
  const profile = Array(last.length).fill(0)
  for(let j=-150;j<267;j++) {
    const z=j/180
    const row=Float64Array.from(last,(_,i)=>h*surface(i*step/w,z))
    ctx.beginPath()
    ctx.moveTo(0,h)
    row.forEach((y,i)=>ctx.lineTo(i*step,y))
    ctx.lineTo(w,h)
    ctx.fillStyle='#f7faff'
    ctx.fill()
    for(let i=0;i<row.length;i++){
      const x=i*step, y=row[i]
      profile[i] = Math.max(profile[i], Math.round(4800*(1-y/h)))
      const slope=(row[i+1]-row[i-1])/(2*step)||0
      const dy=y-last[i]
      const fade=Math.min(1,Math.max(0,z+1.01))*Math.min(1,.13+1.3*x/w+.4*z)
      const density=Math.max(0,Math.min(1,.49+slope*.35+dy*.027))
      ctx.fillStyle='rgba(8,65,232,'+fade*(.5+density*.5)+')'
      const radius=1.37+density*2.82
      ctx.beginPath()
      ctx.arc(x+rand()*1.4,y+(rand()-.5)*1.5,radius,0,Math.PI*2)
      ctx.fill()
      last[i]=y
    }
  }
  return profile
}
