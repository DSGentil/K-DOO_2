'use strict';
for (const button of document.querySelectorAll('[data-open]')) {
 button.addEventListener('click', () => {
  button.closest('dialog')?.close();
  document.getElementById(button.dataset.open).showModal();
 });
}
for (const button of document.querySelectorAll('[data-close]')) {
 button.addEventListener('click',()=>button.closest('dialog').close());
}
const form=document.querySelector('#optin'), success=document.querySelector('#success');
const direct=document.querySelector('#direct'), error=document.querySelector('#error');
const submit=form.querySelector('button'), endpoint=window.KDOO_LEAD_API;
if(endpoint){
 direct.hidden=true; form.hidden=false;
 form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  if(submit.disabled || !form.reportValidity())return;
  submit.disabled=true; error.hidden=true; submit.textContent='Liberando…';
  try {
   const res=await fetch(endpoint,{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:new FormData(form).get('email')}),signal:AbortSignal.timeout(12000)});
   if(!res.ok || (await res.json()).ok !== true) throw Error('Not saved');
   form.reset();form.hidden=true;success.hidden=false;success.focus();
  } catch { error.textContent='Não foi possível registrar o e-mail agora. Tente novamente em instantes.';error.hidden=false; }
  finally {submit.disabled=false;submit.textContent='Liberar meu PDF';}
 });
}
