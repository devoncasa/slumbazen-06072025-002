import test from 'node:test';
import assert from 'node:assert/strict';
import {legacyDestination} from '../shared/legacyLocation.mjs';

test('legacy language links carry outer enquiry parameters in every published version',()=>{
 for(const language of 'th en zh ar hi nl fr lo vi de ja ko id ms es zh-hant'.split(' ')){
  const result=new URL(legacyDestination('#/'+language+'/contact','?subject=BathMatInquiry&item=Hotel%20Bath%20Mat'),'https://www.slumbazen.com');
  assert.equal(result.pathname,'/'+language+'/contact');assert.equal(result.searchParams.get('subject'),'BathMatInquiry');assert.equal(result.searchParams.get('item'),'Hotel Bath Mat');
 }
});
test('legacy destination values take precedence while outer repeated values and sections survive',()=>{
 const result=new URL(legacyDestination('#/fr/contact?subject=Inner&items=SKU1#enquiry','?subject=Outer&dimensions=18x28in&tag=a&tag=b'),'https://www.slumbazen.com');
 assert.equal(result.searchParams.get('subject'),'Inner');assert.equal(result.searchParams.get('items'),'SKU1');assert.equal(result.searchParams.get('dimensions'),'18x28in');assert.deepEqual(result.searchParams.getAll('tag'),['a','b']);assert.equal(result.hash,'#enquiry');
});
test('nonlegacy fragments and external-looking fragments are not migrations',()=>{
 for(const hash of ['','#main','#//evil.example/en/','#/unknown/contact','#/english/contact','#https://example.invalid/en/'])assert.equal(legacyDestination(hash,'?subject=Keep'),null);
});
test('normalization cannot discard the language prefix or produce an external redirect',()=>{
 for(const hash of ['#/en/..//evil.example/','#/en/%2e%2e//evil.example/','#/en/..\\/evil.example/','#/en/../../fr/../..//evil.example/'])assert.equal(legacyDestination(hash,'?subject=Keep'),null);
 assert.equal(legacyDestination('#/en/guide/../contact','?item=Keep'),'/en/contact?item=Keep');
});
