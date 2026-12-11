'use strict';
for(const deck of document.querySelectorAll('[data-method]')){
 const isCase=deck.dataset.kind==='case';
 const tabs=[...deck.querySelectorAll('[data-step]')], panels=[...deck.querySelectorAll('[data-panel]')];
 const list=deck.querySelector('.deck-tabs'), track=deck.querySelector('.deck-panels');
 const back=deck.querySelector('[data-back]'), next=deck.querySelector('[data-next]'), count=deck.querySelector('[data-count]');
 let active=-1;
 function show(index,focus=false){
  if(index<0 || index>=tabs.length || index===active)return;
  if(active>=0 && panels[active].contains(document.activeElement)) focus=true;
  deck.dataset.direction=index<active?'back':'next';
  tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;});
  panels.forEach((p,i)=>{p.hidden=i!==index;});
  deck.style.setProperty('--progress',String((index+1)/tabs.length));
  count.textContent=(isCase?'Caso ':'Etapa ')+(index+1)+' de '+tabs.length;
  back.disabled=index===0;
  next.firstChild.textContent=index===tabs.length-1?'Voltar ao início ':(isCase?'Próximo caso ':'Próxima etapa ');
  next.setAttribute('aria-label',index===tabs.length-1?(isCase?'Voltar ao primeiro caso':'Voltar à primeira etapa'):(isCase?'Próximo caso':'Próxima etapa'));
  active=index;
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
 track.addEventListener('touchstart',e=>{touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
 track.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
 track.addEventListener('touchend',e=>{
  if(!touch || e.changedTouches.length!==1)return;
  const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)show(active+(dx<0?1:-1));
 },{passive:true});
 deck.querySelector('.deck-controls').hidden=false;
 deck.querySelector('.deck-nav').hidden=false;
 show(0);
}