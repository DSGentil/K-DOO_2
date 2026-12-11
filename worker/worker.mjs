const json = (body,status,headers={}) => Response.json(body,{status,headers:{...headers,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export default {
 async fetch(request,env) {
  const url=new URL(request.url), origin=request.headers.get('Origin');
  if(url.pathname!=='/lead')return json({ok:false},404);
  if(!env.ALLOWED_ORIGIN || origin!==env.ALLOWED_ORIGIN) return json({ok:false},403);
  const cors={'Access-Control-Allow-Origin':env.ALLOWED_ORIGIN,'Vary':'Origin'};
  if(request.method==='OPTIONS') return new Response(null,{status:204,headers:{...cors,'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}});
  if(request.method!=='POST')return json({ok:false},405,{...cors,Allow:'POST, OPTIONS'});
  if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type')??''))return json({ok:false},415,cors);
  let input;
  try {
   if(!request.body)return json({ok:false},400,cors);
   const reader=request.body.getReader(), decoder=new TextDecoder();let data='',bytes=0;
   for (;;) {const {value,done}=await reader.read();if(done) break;bytes+=value.length;
    if(bytes>1024){await reader.cancel();return json({ok:false},413,cors);}
    data+=decoder.decode(value,{stream:true});
   }
   input=JSON.parse(data+decoder.decode());
  } catch {return json({ok:false},400,cors);}
  const email=typeof input?.email==='string'?input.email.trim().toLowerCase():'';
  if(email.length>254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(email)) return json({ok:false},422,cors);
  try {
   const result=await env.DB.prepare('INSERT INTO leads (email) VALUES (?) ON CONFLICT(email) DO NOTHING').bind(email).run();
   return result.success?json({ok:true},200,cors):json({ok:false},503,cors);
  } catch {return json({ok:false},503,cors);}
 }
};
