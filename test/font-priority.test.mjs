import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('measured Thai homepage fonts use matching CORS preloads without prioritizing unrelated locales',()=>{
 const html=fs.readFileSync('dist/th/index.html','utf8');const preloads=[...html.matchAll(/<link[^>]+rel="preload"[^>]+as="font"[^>]*>/g)].map(m=>m[0]);assert.equal(preloads.length,2);
 for(const subset of ['thai','latin']){
  const tag=preloads.find(s=>s.includes('sarabun-'+subset+'-400-normal-'));assert(tag);assert(tag.includes('crossorigin="anonymous"'));assert(tag.includes('type="font/woff2"'));
  const href=tag.match(/href="([^"]+)"/)[1];const bytes=fs.readFileSync('dist'+href);assert.equal(bytes.subarray(0,4).toString(),'wOF2');assert(html.includes('url('+href+')')||html.includes('url("'+href+'")'));assert(html.indexOf('as="image"')<html.indexOf(tag));
 }
 for(const lang of 'en zh ar hi nl fr lo vi de ja ko id ms es zh-hant'.split(' '))assert(!fs.readFileSync('dist/'+lang+'/index.html','utf8').includes('as="font"'));
 assert(!fs.readFileSync('dist/th/contact/index.html','utf8').includes('as="font"'));
});
