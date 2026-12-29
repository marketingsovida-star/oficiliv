const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
function menu(open){$('#nav').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open);$('#toggle').textContent=open?'×':'☰'}
$('#toggle').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
all('.buy').forEach(button=>button.addEventListener('click',()=>document.querySelector('#preview').showModal()))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')

function sticky(){let r=$('#kits').getBoundingClientRect();$('aside').hidden=$('#topo').getBoundingClientRect().bottom>65||r.top<innerHeight&&r.bottom>65||$('footer').getBoundingClientRect().top<innerHeight}
addEventListener('scroll',sticky,{passive:true});addEventListener('resize',sticky);sticky()
new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!reduced.matches)e.target.play().catch(()=>{});else e.target.pause()})).observe($('.kitintro video'))
all('video[controls]').forEach(v=>v.onplay=()=>all('video[controls]').forEach(w=>{if(v!==w)w.pause()}))

const header=$('header')
function pin(){
 header.classList.toggle('on',$('#topo').getBoundingClientRect().bottom<80)
}
pin();addEventListener('scroll',pin,{passive:true});addEventListener('resize',pin)
all('.player').forEach(box=>{
 const v=box.querySelector('video'),btn=box.querySelector('button')
 v.controls=false
 const start=async()=>{v.controls=true;box.classList.add('started');try{await v.play()}catch{box.classList.remove('started')}}
 btn.onclick=start
 v.addEventListener('click',()=>{if(!v.controls)start()})
 v.onended=()=>{v.controls=false;box.classList.remove('started');v.load()}
 new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!v.paused)v.pause()}).observe(box)
})
all('.ingredients details').forEach(d=>d.ontoggle=()=>{if(d.open)all('.ingredients details').forEach(other=>{if(other!==d)other.open=false})})
all('.tabs a').forEach(a=>a.onclick=()=>{all('.tabs a').forEach(n=>n.classList.remove('current'));a.classList.add('current')})
$('.tabs a').classList.add('current')
if(!reduced.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.4,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:570,easing:'ease-out'});observer.unobserve(e.target)}}))
 all('section:not(#topo) h2,.grid article,.gallery figure,.ingredients').forEach(n=>observer.observe(n))
}

const gallery=$('.gallery'),pager=$('.controls')
function pages(){
 const count=1+Math.round((gallery.scrollWidth-gallery.clientWidth)/(gallery.querySelector('figure').offsetWidth+16))
 const mark=()=>{const active=Math.round(gallery.scrollLeft/(gallery.querySelector('figure').offsetWidth+16));Array.from(pager.children).forEach((el,i)=>el.setAttribute('aria-current',String(active===i)))}
 if(pager.childElementCount!==count){
 pager.replaceChildren()
 for(let i=0;i<count;i++){
 const button=document.createElement('button')
 button.setAttribute('aria-label','Mostrar posição '+(i+1)+' de '+count)
 button.onclick=()=>gallery.scrollTo({left:i*(gallery.querySelector('figure').offsetWidth+16),behavior:reduced.matches?'instant':'smooth'})
 pager.append(button)
 }
 }
 gallery.onscroll=mark;mark()
}
pages();new ResizeObserver(pages).observe(gallery)

const dailyVideo=$('#dia video'), chapters=all('.chapters button')
function highlightScene(){
  chapters.forEach(btn=>btn.setAttribute('aria-current',String(Number(btn.dataset.start)===Math.min(9,Math.floor(dailyVideo.currentTime/3)*3))))
}
chapters.forEach(btn=>btn.addEventListener('click',async()=>{
  dailyVideo.controls=true
  dailyVideo.closest('.player').classList.add('started')
  dailyVideo.currentTime=Number(btn.dataset.start)
  try{await dailyVideo.play()}catch{dailyVideo.closest('.player').classList.remove('started');dailyVideo.controls=false}
}))
dailyVideo.addEventListener('timeupdate',highlightScene)
dailyVideo.addEventListener('seeked',highlightScene)
dailyVideo.addEventListener('emptied',highlightScene)
highlightScene()
