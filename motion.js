(()=>{const $=s=>[...document.querySelectorAll(s)],[lens]=$('.lens'),[video]=$('video'),[menu]=$('#menu'),[links]=$('#links');
const move=e=>lens.style.setProperty('--mx',e.clientX-lens.getBoundingClientRect().left+'px');lens.onpointermove=lens.onpointerdown=move;
const tabs=$('[data-s]');tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach(t=>t.setAttribute('aria-selected',t===b));$('.pane').forEach((p,j)=>p.hidden=i!==j)});
$('[data-img]').forEach(b=>b.onclick=()=>{$('#screen')[0].src=`images/${b.dataset.img}.jpg`;$('[data-img]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('[data-t]').forEach(b=>b.onclick=()=>{video.currentTime=+b.dataset.t;video.play().catch(()=>{})});
if(matchMedia('(prefers-reduced-motion: reduce)').matches){video.autoplay=false;video.pause()}
const open=v=>{links.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)};
menu.onclick=()=>open(!links.classList.contains('open'));links.onclick=()=>open(false);addEventListener('keydown',e=>e.key==='Escape'&&open(false));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$('#links a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))),{rootMargin:'-40% 0px -55%'});$('section[id]').forEach(s=>io.observe(s))})();
