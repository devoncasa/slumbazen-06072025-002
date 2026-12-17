import {enquiryLimits} from '../shared/enquiryLimits.mjs';
import {createHash} from 'node:crypto';
const languages=new Set('th en zh zh-hant ar hi nl fr lo vi de ja ko id ms es'.split(' '));
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const json=(data,status=200)=>Response.json(data,{status,headers});
async function boundedBody(req){
 const declared=req.headers.get('content-length');
 if(declared&&/^\d+$/.test(declared)&&Number(declared)>enquiryLimits.bodyBytes){
  try{await req.body?.cancel()}catch{}
  return null;
 }
 if(!req.body)return '';
 const reader=req.body.getReader();const chunks=[];let size=0;
 try{
  while(true){
   const {value,done}=await reader.read();if(done)break;
   size+=value.byteLength;
   if(size>enquiryLimits.bodyBytes){try{await reader.cancel()}catch{}return null}
   chunks.push(value);
  }
 }finally{reader.releaseLock()}
 const bytes=new Uint8Array(size);let offset=0;
 for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength}
 return new TextDecoder().decode(bytes);
}
export async function receiveEnquiry(req,{store,forward,production=true,now=Date.now}){
 if(req.method==='GET')return json({service:'slumbazen-enquiry',ready:production});
 if(req.method!=='POST')return json({error:'method'},405);
 if(!production)return json({error:'preview_read_only'},503);
 if(!['https://www.slumbazen.com','https://slumbazen.com'].includes(req.headers.get('origin')))return json({error:'origin'},403);
 if(!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return json({error:'content_type'},415);
 const raw=await boundedBody(req);if(raw===null)return json({error:'too_large'},413);
 const form=new URLSearchParams(raw);
 const fields=Object.fromEntries(form);
 if(fields['bot-field'])return json({error:'invalid_submission'},400);
 const id=fields.submission_id;
 if(!/^[a-f0-9-]{36}$/.test(id||'')||fields['form-name']!=='slumbazen-enquiry'||!languages.has(fields.language)||
 !fields.name?.trim()||fields.name.length>120||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email||'')||fields.email.length>254||!fields.message?.trim()||fields.message.length>enquiryLimits.messageCharacters)return json({error:'fields'},400);
 const digest=createHash('sha256').update(JSON.stringify([fields.name.trim(),fields.email.trim(),fields.message,fields.language])).digest('hex');
 const key='receipt/'+id;
 const responseFor=record=>record?.digest!==digest?json({error:'reference_conflict'},409):record.state==='received'?json({received:true,submission_id:id}):json({received:false,submission_id:id,state:'receipt_unconfirmed'},202);
 const existing=await store.get(key,{type:'json'});if(existing)return responseFor(existing);
 const claim={digest,state:'pending',created:now()};
 const reserved=await store.setJSON(key,claim,{onlyIfNew:true});
 if(!reserved.modified)return responseFor(await store.get(key,{type:'json'}));
 // Only one claimant may forward. Ambiguous acceptance is never automatically
 // resent: the customer retains the draft/reference and can contact the shop.
 const payload=new URLSearchParams(Object.fromEntries(['form-name','name','email','message','language','bot-field','submission_id'].map(k=>[k,fields[k]||''])));
 try{
  const result=await forward(payload);
  const body=await result.text();
  if(!result.ok||body.includes('data-form-definition'))return json({received:false,submission_id:id,state:'receipt_unconfirmed'},202);
  await store.setJSON(key,{...claim,state:'received'},{onlyIfMatch:reserved.etag});
  return json({received:true,submission_id:id});
 }catch{return json({received:false,submission_id:id,state:'receipt_unconfirmed'},202);}
}
