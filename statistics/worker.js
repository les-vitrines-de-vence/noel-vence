const offers = [{"id":"1","date":"2026-12-01","commerce":"Harmonie Institut"},{"id":"2","date":"2026-12-02","commerce":"Casa Verde\nLe Temps des Saveurs"},{"id":"3","date":"2026-12-03","commerce":"Cercle Créatif"},{"id":"4","date":"2026-12-04","commerce":"Serenity by Laloux\n— Hair Spa"},{"id":"5","date":"2026-12-05","commerce":"Golden Souls"},{"id":"6","date":"2026-12-06","commerce":"Nook Coffee"},{"id":"7","date":"2026-12-07","commerce":"Les cookies de Noël de Delphine"},{"id":"8","date":"2026-12-08","commerce":"La Coquetterie Vençoise"},{"id":"9","date":"2026-12-08","commerce":"Les Créations du Bonheur"},{"id":"10","date":"2026-12-09","commerce":"La Vence Céleste"},{"id":"11","date":"2026-12-10","commerce":"Inside Shine\nStéphanie B"},{"id":"12","date":"2026-12-11","commerce":"Jojo by Jojo"},{"id":"13","date":"2026-12-11","commerce":"L’Atelier du Printemps"},{"id":"14","date":"2026-12-12","commerce":"Papeterie Multi-Services"},{"id":"15","date":"2026-12-13","commerce":"La Magie de Rose"},{"id":"16","date":"2026-12-14","commerce":"Mon Déclic Nutrition"},{"id":"17","date":"2026-12-15","commerce":"Marianne\n— Au Cœur d’une Artis’Âme"},{"id":"18","date":"2026-12-16","commerce":"Agence AXA AOC\n— Assez, Orru, Chauvet"},{"id":"19","date":"2026-12-17","commerce":"Matness Coffee"},{"id":"20","date":"2026-12-18","commerce":"LM Boutique"},{"id":"21","date":"2026-12-18","commerce":"Caroline\n— art-thérapeute\nspécialisée en médiation musicale"},{"id":"22","date":"2026-12-19","commerce":"La Galerie de la Pierre"},{"id":"23","date":"2026-12-20","commerce":"Patrice Arbona\n— maître chocolatier glacier"},{"id":"24","date":"2026-12-21","commerce":"La Galerie de la Pierre"},{"id":"25","date":"2026-12-22","commerce":"Co’Keit"},{"id":"26","date":"2026-12-23","commerce":"Taline\n— cuisine d’Arménie et d’ailleurs"},{"id":"27","date":"2026-12-24","commerce":"L’Artisanat Avance"}];
const origin = 'https://les-vitrines-de-vence.github.io';
const headers = {'Cache-Control':'no-store','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'};
const cors = {'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'};
function json(value,status=200,extra={}){return new Response(JSON.stringify(value),{status,headers:{...headers,...extra}});}
function localTime(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));return {day:p.year+'-'+p.month+'-'+p.day,hour:Number(p.hour)};}
export default {async fetch(request,env){
 const path=new URL(request.url).pathname;
 if(path==='/health'&&request.method==='GET')return json({ready:!!env.DB&&!!env.ADMIN_TOKEN});
 if(path==='/event'){
  if(request.headers.get('Origin')!==origin)return json({error:'origin'},403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(request.method!=='POST')return json({error:'method'},405,cors);
  try{
   const reader=request.body?.getReader();if(!reader)return json({error:'body'},400,cors);
   let size=0, chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>512){await reader.cancel();return json({error:'size'},413,cors);}chunks.push(value);}
   const body=JSON.parse(await new Blob(chunks).text());const {day,hour}=localTime();
   if(day<'2026-12-01'||day>'2026-12-25')return json({error:'period'},400,cors);
   const type=body.type;const id=type==='offer'?String(body.id):'-';
   if(!['visit','offer','contact'].includes(type)|| (type==='offer'&&!offers.some(o=>o.id===id&&o.date===day)))return json({error:'event'},400,cors);
   await env.DB.prepare('INSERT INTO counts(day,hour,type,offer_id,n) VALUES(?,?,?,?,1) ON CONFLICT(day,hour,type,offer_id) DO UPDATE SET n=n+1').bind(day,hour,type,id).run();
   return json({ok:true},200,cors);
  }catch{return json({error:'unavailable'},503,cors);}
 }
 if(path==='/stats'&&request.method==='GET'){
  if(!env.ADMIN_TOKEN||request.headers.get('Authorization')!=='Bearer '+env.ADMIN_TOKEN)return json({error:'unauthorized'},401);
  try{const {results}=await env.DB.prepare('SELECT day,hour,type,offer_id,n FROM counts ORDER BY day,hour').all();return json({offers,counts:results});}catch{return json({error:'unavailable'},503);}
 }
 return json({error:'not found'},404);
}};