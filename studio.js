(()=>{
const $=x=>document.querySelector(x),all=x=>[...document.querySelectorAll(x)],calm=matchMedia('(prefers-reduced-motion: reduce)')
const scene=PB.hero, poster=$('#still'), buttons=all('#heroTabs button'), motion=$('#motion')
const desc=[$("#pitch").innerHTML,...PB.industry]
const labels={de:['Animation pausieren','Animation abspielen'],en:['Pause animation','Play animation'],fr:['Mettre en pause','Lire l’animation'],it:['Pausa animazione','Riproduci animazione']}[PB.lang]
let idx=0, selected=0, automatic=true, timer
function show(i,manual=false){
 idx=i
 buttons.forEach((q,j)=>q.setAttribute('aria-pressed',i===j))
 poster.src='/assets/scene'+i+'.webp'
 scene.go(i)
 // Only an explicit selection changes the offer and the enquiry text.
 if(manual){
   automatic=false
   selected=i
   $('#pitch').innerHTML=desc[i]
 }
}
buttons.forEach((b,i)=>b.onclick=()=>show(i,true))
function syncMotion(){
 clearInterval(timer)
 motion.hidden=calm.matches
 motion.classList.toggle('paused',!!scene.paused)
 motion.setAttribute('aria-label',labels[scene.paused?1:0])
 if(!scene.paused && !calm.matches){
   timer=setInterval(()=>{
     if(automatic && scene.on && !document.hidden && !$('#heroTabs').matches(':hover,:focus-within')) show((idx+1)%buttons.length)
   },5200)
 }
 scene.wake()
}
motion.onclick=()=>{scene.paused=!scene.paused;syncMotion()}
calm.addEventListener('change',syncMotion)
syncMotion()
let suggested=''
$('#mainCTA').onclick=()=>{
 const field=$('#message')
 if(field.value && field.value!==suggested)return
 suggested=field.value=PB.suggestions[selected]}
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
