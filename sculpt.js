function renderModel(ctx,w,id,yaw,tilt,progress=1){
 const {cos,sin,abs,max,min}=Math,C=cos(yaw),S=sin(yaw),K=cos(tilt),T=sin(tilt),unit=w/[32,46,47,46][id]
 let verts=[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]
 function project(x,y,z){return [(x*C+z*S),y*K-(z*C-x*S)*T,y*T+(z*C-x*S)*K]}
 const V=verts.map(a=>project(...a))
 const parts=[[[4,0,3,5],1],[[5,3,2,6],2],[[0,1,2,3],4]]
 const cube=(x,y,z,m,f,ind)=>{
 let [u,v,d]=project(x,y,z)
 let noise=Math.sin(ind*462.1)*.5+.5, p=min(1,max(0,progress*1.64-noise*.36-(.5+v/34)*.28));p=p*p*(3-2*p)
 if(!p)return
 const side=.487*p, pos=V.map(([a,b])=>[(u+a*side+(1-p)*sin(ind)*7)*unit+w*.5,w*((id===1)?.38:.414)-(v+b*side+(1-p)*8)*unit])
 let h=.50+v*unit/w*.89-u*unit/w*.28+.08*d/10+noise*.068
 if(m===3)h=1.4
 const col=(l)=>{let ramp=[[4,39,132],[5,89,213],[22,164,253],[103,224,255],[211,251,255],[249,255,255]],k=min(4.99,max(0,l*3.8)),lo=Math.floor(k);return 'rgb('+ramp[lo].map((a,j)=>Math.round(a+(ramp[lo+1][j]-a)*(k-lo))).join(',')+')'}
 for(let [vs,flag] of parts){
 if(!(flag&f))continue
 ctx.beginPath();for(let j of vs)ctx.lineTo(...pos[j]);ctx.closePath()
 let light=flag===1?h*.54-.12:flag===2?h+.24:h
 ctx.fillStyle=col(light);ctx.fill()
 ctx.strokeStyle=flag===1?'#599eff88':'#d0fcff90';ctx.lineWidth=unit*.024;ctx.stroke()
 if(flag===4){ctx.beginPath();ctx.moveTo(...pos[3]);ctx.lineTo(...pos[2]);ctx.strokeStyle='#eaffffc0';ctx.lineWidth=unit*.044;ctx.stroke()}
 }
 }
 ctx.clearRect(0,0,w,w*.85)
 blocks[id].map((xyz,i)=>[project(...xyz)[2],i]).sort((a,b)=>a[0]-b[0]).forEach(([d,i])=>cube(...blocks[id][i],i))
}
