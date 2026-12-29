(()=>{
const $=x=>document.querySelector(x),all=x=>[...document.querySelectorAll(x)],calm=matchMedia('(prefers-reduced-motion: reduce)')
const canvas=$('#sculpt'),ctx=canvas.getContext('2d'),poster=$('#still'),stage=$('.scene'),buttons=all('.picker button')
const yaw=[.46,.34,.34,.57],tilt=[.38,.43,.22,.34]
let idx=0,frame=0,u=0,v=0,ax=0,ay=0,enter=0,prev=0
const desc=[$("#pitch").innerHTML,...PB.industry]
function draw(now){
 frame=0
 if(calm.matches||!ctx){canvas.hidden=true;poster.style.opacity=1;return}
 if(now-prev<30){frame=requestAnimationFrame(draw);return}
 prev=now
 ax+=.24*(u-ax);ay+=.24*(v-ay)
 const progress=Math.min(1,(now-enter)/580)
 renderModel(ctx,canvas.width,idx,yaw[idx]+ax*.14,tilt[idx]+ay*.085,progress)
 canvas.hidden=false;poster.style.opacity=0
 if(progress<1||Math.abs(u-ax)+Math.abs(v-ay)>.008)frame=requestAnimationFrame(draw)
}
const start=()=>{if(!frame)frame=requestAnimationFrame(draw)}
stage.onpointermove=e=>{
 if(e.pointerType==='touch'||calm.matches)return
 let r=stage.getBoundingClientRect();u=2*(e.clientX-r.left)/r.width-1;v=2*(e.clientY-r.top)/r.height-1;start()
}
stage.onpointerleave=()=>{u=v=0;start()}
calm.addEventListener('change',start)
buttons.forEach((b,i)=>b.onclick=()=>{
 if(idx===i)return
 idx=i;buttons.forEach((q,j)=>q.setAttribute('aria-pressed',i===j));poster.src='assets/scene'+i+'.webp'
 $('#pitch').innerHTML=desc[i];enter=performance.now();start()
})
let suggested=''
$('#mainCTA').onclick=()=>{
 const field=$('#message')
 if(field.value && field.value!==suggested)return
 suggested=field.value=PB.suggestions[idx]}
for(let i=0;i<57;i++){
 let bit=document.createElement('i'),big=i<9
 let [x,y]=big?[[12,31],[28,9],[85,20],[91,54],[71,78],[48,87],[6,62],[24,77],[94,38]][i]:[(i*79.615)%100,(i*36.53)%100]
 bit.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+i%6+'s;--s:'+(big?[15,7,22,8,15,9,6,11,6][i]:i%3+1)+'px;opacity:'+(big?.9:.45)
 if(big)bit.className='chunk';$('.particles').append(bit)
}
const sun=$('#sun')
sun.oninput=()=>{
 let q=sun.value/100,min=Math.round(210*q/5)*5+1050
 let time=Math.floor(min/60)+':'+String(min%60).padStart(2,'0')
 $('#sunTime').textContent=time;sun.setAttribute('aria-valuetext',time)
 let p=$('.viewlake');p.style.setProperty('--night',q);p.style.setProperty('--sx',62+q*12+'%');p.style.setProperty('--sy',16+q*23+'%')
}
sun.oninput()
const slots=all('#slots button'),book=$('#confirm'),pickup=$('#pickup')
let pick=0,done=false
slots.forEach((b,i)=>b.onclick=()=>{pick=i;slots.forEach((s,j)=>s.setAttribute('aria-pressed',i===j))})
book.onclick=()=>{
 done=!done;$('#slots').hidden=done;pickup.hidden=!done
 pickup.textContent=done?PB.pickup+' '+slots[pick].textContent+' h':''
 book.textContent=done?PB.change:PB.book
}
})()
