// Optional login-free sync scaffold using a private recovery key.
// Required Netlify env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SYNC_ALLOWED_ORIGIN
// Create table first using backend/SUPABASE_SCHEMA.sql. Never expose service-role key in browser.
import { createHash } from 'node:crypto';
const json=(statusCode,body)=>({statusCode,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'},body:JSON.stringify(body)});
export default async (request)=>{
 const allowed=process.env.SYNC_ALLOWED_ORIGIN||'';
 if(!allowed||request.headers.origin!==allowed)return json(403,{error:'Origin not allowed or sync is not configured'});
 if(process.env.SYNC_ENABLED!=='true')return json(503,{error:'Cloud sync is not enabled'});
 const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return json(503,{error:'Cloud sync is not configured'});
 const recovery=request.headers['x-sync-recovery-key']||'';
 if(!/^[A-Za-z0-9_-]{40,100}$/.test(recovery))return json(401,{error:'Valid recovery key required'});
 const vault=createHash('sha256').update(recovery).digest('hex');
 const endpoint=`${url.replace(/\/$/,'')}/rest/v1/sync_vaults?vault_hash=eq.${vault}`;
 const headers={apikey:key,authorization:`Bearer ${key}`,'content-type':'application/json',prefer:'return=representation'};
 try{
  if(request.httpMethod==='GET'){
   const r=await fetch(endpoint,{headers}); if(!r.ok)return json(502,{error:'Sync database request failed'});
   const rows=await r.json(); return json(200,{payload:rows[0]?.payload||null,updated_at:rows[0]?.updated_at||null});
  }
  if(request.httpMethod==='PUT'){
   if((request.body||'').length>100000)return json(413,{error:'Backup exceeds 100 KB'});
   let body;try{body=JSON.parse(request.body||'{}')}catch{return json(400,{error:'Invalid JSON'})}
   if(!body.payload||typeof body.payload!=='object'||Array.isArray(body.payload))return json(400,{error:'Invalid payload'});
   const r=await fetch(`${url.replace(/\/$/,'')}/rest/v1/sync_vaults`,{method:'POST',headers:{...headers,'prefer':'resolution=merge-duplicates,return=representation'},body:JSON.stringify({vault_hash:vault,payload:body.payload,updated_at:new Date().toISOString()})});
   if(!r.ok)return json(502,{error:'Sync database write failed'}); return json(200,{saved:true});
  }
  return json(405,{error:'Method not allowed'});
 }catch{return json(502,{error:'Cloud sync temporarily unavailable'})}
};
