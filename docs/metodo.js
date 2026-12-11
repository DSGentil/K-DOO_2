'use strict';
const deck=document.querySelector('[data-method]');
if(deck){
 const tabs=[...deck.querySelectorAll('[data-step]')], panels=[...deck.querySelectorAll('[data-panel]')];
 const list=deck.querySelector('.deck-tabs'), track=deck.querySelector('.deck-panels');
 const back=deck.querySelector('[data-back]'), next=deck.querySelector('[data-next]'), count=deck.querySelector('[data-count]');
 let active=-1, idleTimer;
 const idleMs=60_000;
 function armIdle(){
  clearTimeout(idleTimer);
  if(active<=0)return;
  idleTimer=setTimeout(()=>{
   if(track.matches(':hover') || track.contains(document.activeElement)){armIdle();return;}
   show(0);
  },idleMs);
 }
 function show(index,focus=false){
  if(index<0 || index>=tabs.length || index===active)return;
  if(active>=0 && panels[active].contains(document.activeElement)) focus=true;
  deck.dataset.direction=index<active?'back':'next';
  tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;t.dataset.slot=String((i-index+tabs.length)%tabs.length);});
  panels.forEach((p,i)=>{p.hidden=i!==index;});
  deck.style.setProperty('--progress',String((index+1)/tabs.length));
  count.textContent='Etapa '+(index+1)+' de '+tabs.length;
  back.disabled=index===0;
  next.firstChild.textContent=index===tabs.length-1?'Voltar ao início ':'Próxima etapa ';
  next.setAttribute('aria-label',index===tabs.length-1?'Voltar à primeira etapa':'Próxima etapa');
  active=index; armIdle();
  if(focus)tabs[index].focus({preventScroll:true});
 }
 list.setAttribute('role','tablist');
 tabs.forEach((t,i)=>{
  t.setAttribute('role','tab');t.setAttribute('aria-controls',panels[i].id);
  panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',t.id);panels[i].tabIndex=0;
  t.addEventListener('click',()=>show(i));
 });
 list.addEventListener('keydown',e=>{
  const offset={ArrowLeft:-1,ArrowRight:1}[e.key];
  const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:offset?(active+offset+tabs.length)%tabs.length:null;
  if(n!==null){e.preventDefault();show(n,true);}
 });
 back.addEventListener('click',()=>{const n=active-1;show(n,n===0);});
 next.addEventListener('click',()=>show((active+1)%tabs.length));
 let touch;
 for(const surface of [track,list]){
 surface.addEventListener('touchstart',e=>{touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
 surface.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
 surface.addEventListener('touchend',e=>{
  if(!touch || e.changedTouches.length!==1)return;
  const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)show(active+(dx<0?1:-1));
 },{passive:true});
 }
 deck.querySelector('.deck-controls').hidden=false;
 deck.querySelector('.deck-nav').hidden=false;
 for(const event of ['pointerdown','pointermove','keydown','touchstart','focusin','focusout']) deck.addEventListener(event,armIdle,{passive:true});
 show(0);
}
const exampleScenes=document.querySelectorAll('.case-scene');
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observeCards=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('synapse-in');observeCards.unobserve(e.target);}});
 },{threshold:.18});
 exampleScenes.forEach(scene=>observeCards.observe(scene));
}
