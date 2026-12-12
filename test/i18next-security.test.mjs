import test from 'node:test';
import assert from 'node:assert/strict';
import {createInstance} from 'i18next';

test('resource bundle merges cannot modify inherited shared built-ins',()=>{
 const original=Object.getOwnPropertyDescriptor(Object.prototype.hasOwnProperty,'call');
 try{
  const i=createInstance();i.init({lng:'en',fallbackLng:'en',initAsync:false,resources:{en:{translation:{}}}});
  i.addResourceBundle('en','translation',{hasOwnProperty:{call:'corrupted'}},true,true);
  assert.equal(typeof Object.prototype.hasOwnProperty.call,'function');
  assert.equal(Object.getOwnPropertyDescriptor(Object.prototype.hasOwnProperty,'call'),original);
 }finally{
  if(original)Object.defineProperty(Object.prototype.hasOwnProperty,'call',original);
  else delete Object.prototype.hasOwnProperty.call;
 }
});
