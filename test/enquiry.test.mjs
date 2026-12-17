import test from 'node:test';import assert from 'node:assert/strict';import {receiveEnquiry} from '../server/enquiry.mjs';
const fields={'form-name':'slumbazen-enquiry',submission_id:'1f204949-cf92-4f68-b57f-06c79f65a901',name:'QA test',email:'qa@example.invalid',message:'Synthetic enquiry; no customer order',language:'en'};
const request=(changes={})=>new Request('https://www.slumbazen.com/api/enquiry',{method:'POST',headers:{origin:'https://www.slumbazen.com','content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({...fields,...changes})});
const memory=()=>{const records=new Map();let etag=0;return {get:async key=>records.get(key)?.data||null,setJSON:async(key,data,opt={})=>{const old=records.get(key);if(opt.onlyIfNew&&old||opt.onlyIfMatch&&old?.etag!==opt.onlyIfMatch)return {modified:false};const tag=String(++etag);records.set(key,{data,etag:tag});return {modified:true,etag:tag};}}};
test('concurrent requests forward once; completed retry returns matching receipt',async()=>{let sent=0;const store=memory(),forward=async()=>{sent++;return new Response('accepted')};const result=await Promise.all([receiveEnquiry(request(),{store,forward}),receiveEnquiry(request(),{store,forward})]);assert.equal(sent,1);assert(result.some(r=>r.status===200));assert.equal((await receiveEnquiry(request(),{store,forward})).status,200);assert.equal(sent,1);assert.equal((await receiveEnquiry(request({message:'changed'}),{store,forward})).status,409)});
test('accepted request with lost response never forwards a retry',async()=>{let sent=0;const store=memory(),forward=async()=>{sent++;throw Error('lost response')};for(let i=0;i<3;i++)assert.equal((await receiveEnquiry(request(),{store,forward})).status,202);assert.equal(sent,1)});
test('storage failure, invalid fields, foreign origin and preview fail closed',async()=>{let sent=0;const forward=async()=>{sent++;return new Response('accepted')};assert.equal((await receiveEnquiry(request(),{store:memory(),forward,production:false})).status,503);assert.equal((await receiveEnquiry(request({language:'invalid'}),{store:memory(),forward})).status,400);const q=request();q.headers.set('origin','https://evil.example');assert.equal((await receiveEnquiry(q,{store:memory(),forward})).status,403);await assert.rejects(()=>receiveEnquiry(request(),{store:{get:async()=>{throw Error('storage down')}},forward}));assert.equal(sent,0)});
test('oversized streamed bodies are cancelled before receipt storage or forwarding',async()=>{
 let pulled=0,cancelled=false,touched=0;
 const stream=new ReadableStream({pull(controller){pulled+=8192;controller.enqueue(new Uint8Array(8192).fill(97));if(pulled>=1048576)controller.close()},cancel(){cancelled=true}});
 const req=new Request('https://www.slumbazen.com/api/enquiry',{method:'POST',headers:{origin:'https://www.slumbazen.com','content-type':'application/x-www-form-urlencoded'},body:stream,duplex:'half'});
 const result=await receiveEnquiry(req,{store:{get:async()=>{touched++;return null}},forward:async()=>{touched++;return new Response('unexpected')}});
 assert.equal(result.status,413);assert(cancelled);assert(pulled<=65536+16384);assert.equal(touched,0);
});
test('encoded byte limit accepts the boundary and rejects one extra byte and Unicode overflow',async()=>{
 const base=new URLSearchParams(fields).toString()+'&padding=';const exact=base+'a'.repeat(65536-Buffer.byteLength(base));let forwarded=0;
 const send=raw=>receiveEnquiry(new Request('https://www.slumbazen.com/api/enquiry',{method:'POST',headers:{origin:'https://www.slumbazen.com','content-type':'application/x-www-form-urlencoded'},body:raw}),{store:memory(),forward:async()=>{forwarded++;return new Response('accepted')}});
 assert.equal((await send(exact)).status,200);assert.equal((await send(exact+'a')).status,413);assert.equal((await send(new URLSearchParams({...fields,message:'ก'.repeat(10000)}).toString())).status,413);assert.equal(forwarded,1);
});
test('declared oversized bodies are rejected without reading their stream',async()=>{
 let cancelled=false,pulled=0;
 const stream=new ReadableStream({pull(controller){pulled++;controller.enqueue(new Uint8Array(1024))},cancel(){cancelled=true}});
 const req=new Request('https://www.slumbazen.com/api/enquiry',{method:'POST',headers:{origin:'https://www.slumbazen.com','content-type':'application/x-www-form-urlencoded','content-length':'1048576'},body:stream,duplex:'half'});
 assert.equal((await receiveEnquiry(req,{store:memory(),forward:async()=>{throw Error('not allowed')}})).status,413);assert(cancelled);assert(pulled<=1);
});
