// Component regression checks in a simulated DOM. This does not measure layout,
// real browser focus behavior, native dialog rendering or real clipboard access.
import {JSDOM} from 'jsdom';
import {build} from 'esbuild';
import assert from 'node:assert/strict';
const dom=new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>',{url:'https://slumbazen.netlify.app/en/hotels?subject=RequestSamplesB2B'});
for(const key of ['window','document','HTMLElement','HTMLInputElement','HTMLTextAreaElement','HTMLSelectElement','HTMLDialogElement','Event','MouseEvent','KeyboardEvent','sessionStorage','localStorage','FormData'])Object.defineProperty(globalThis,key,{value:dom.window[key],configurable:true});
Object.defineProperty(globalThis,'navigator',{value:dom.window.navigator,configurable:true});
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
globalThis.requestAnimationFrame=fn=>setTimeout(fn,0);globalThis.cancelAnimationFrame=clearTimeout;globalThis.innerHeight=900;globalThis.scrollY=0;
globalThis.addEventListener=dom.window.addEventListener.bind(dom.window);globalThis.removeEventListener=dom.window.removeEventListener.bind(dom.window);
globalThis.IntersectionObserver=class{observe(){}disconnect(){}};
globalThis.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});dom.window.matchMedia=globalThis.matchMedia;dom.window.scrollTo=()=>{};
dom.window.HTMLElement.prototype.scrollIntoView=function(){};
dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true};dom.window.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new dom.window.Event('close'))};
let copied='';Object.defineProperty(dom.window.navigator,'clipboard',{value:{writeText:async text=>{copied=text}}});
// The provider and loader must share the same module cache, so export the loader
// through an additional bundled entry instead of importing a second cache.
await build({stdin:{contents:"export {default as App,SiteRoutes} from './App';export {loadLocale} from './localeResources';export {loadRoute} from './routeResources';export {findBedding} from './ShoppingTools';export {deliverInquiry,deliveryWords} from './InquiryDelivery';export {pageSEO} from './seo';export {shoppingCopy} from './shoppingCopy';export {languages} from './content';",resolveDir:process.cwd(),loader:'tsx'},outfile:'.interaction-entry.mjs',bundle:true,platform:'node',format:'esm',packages:'external'});
const {App,SiteRoutes,loadLocale,loadRoute,findBedding,deliverInquiry,deliveryWords,pageSEO,shoppingCopy,languages}=await import('../.interaction-entry.mjs');const React=await import('react');const {createRoot}=await import('react-dom/client');const {act}=React;
let root;
async function mount(path,lang){if(root)await act(async()=>root.unmount());dom.reconfigure({url:'https://slumbazen.netlify.app'+path});await loadLocale(lang);await loadRoute(new URL(path,'https://example.invalid').pathname.split('/').slice(2).join('/').replace(/\/+$/,''));root=createRoot(document.getElementById('root'));await act(async()=>{root.render(React.createElement(App));await new Promise(r=>setTimeout(r,15))});}
async function click(e){assert(e,'click target');await act(async()=>{e.click();await new Promise(r=>setTimeout(r,15))})}
async function change(e,value){const proto=e.tagName==='TEXTAREA'?dom.window.HTMLTextAreaElement.prototype:e.tagName==='SELECT'?dom.window.HTMLSelectElement.prototype:dom.window.HTMLInputElement.prototype;await act(async()=>{Object.getOwnPropertyDescriptor(proto,'value').set.call(e,value);e.dispatchEvent(new dom.window.Event('input',{bubbles:true}));e.dispatchEvent(new dom.window.Event('change',{bubbles:true}));await Promise.resolve()});}
await mount('/en/hotels?subject=RequestSamplesB2B','en');assert.equal(document.querySelector('.enquiry select').value,'sample');
await change(document.querySelector('.enquiry input'),'20');await change(document.querySelector('.enquiry textarea:not([readonly])'),'Queen beds, Bangkok delivery');
assert(document.querySelector('.enquiry-preview').value.includes('20'));assert(document.querySelector('.enquiry-preview').value.includes('Queen beds'));
await click(document.getElementById('language-menu-button'));const arabic=document.querySelector('.language-options a[lang="ar"]');assert(arabic?.getAttribute('href')?.includes('/ar/hotels/')); 
await act(async()=>{arabic.click();await loadLocale('ar');await new Promise(r=>setTimeout(r,20))});assert.equal(document.documentElement.lang,'ar');assert.equal(document.documentElement.dir,'rtl');assert(window.location.pathname.startsWith('/ar/'));assert(window.location.search.includes('RequestSamplesB2B'));assert.equal(document.querySelector('.enquiry select').value,'sample');assert.equal(document.querySelector('.enquiry input').value,'20');assert(document.querySelector('.enquiry-preview').value.includes('Queen beds'));
await act(async()=>{await new Promise(r=>setTimeout(r,25))});const translatedSections=[...document.querySelectorAll('main section[id]')].map(el=>el.querySelector('h2,h3')?.textContent?.trim()||'').filter(Boolean);assert.deepEqual([...document.querySelector('.journey-select select').options].map(o=>o.textContent),translatedSections,'Section menu must follow translated headings');
await click(document.querySelector('.enquiry button'));assert(copied.includes('Queen beds'));assert(copied.includes('20'));
await mount('/en/product/pc-std-st370p-091/','en');assert(document.getElementById('product-specifications').textContent.includes('50.8'));assert(document.getElementById('product-specifications').textContent.includes('76.2'));assert(document.querySelector('.enquiry-preview').value.includes('20 × 30'));
const pillowMessage=document.querySelector('.enquiry-preview').value;
assert(pillowMessage.includes('20 × 30 × 6'));
assert(pillowMessage.includes('Catalogue price: ฿92.50'));
assert(pillowMessage.includes('Sales unit: Confirm whether'));
assert(pillowMessage.includes('https://slumbazen.netlify.app/en/product/pc-std-st370p-091/'));
const zoom=document.querySelector('.product-detail .textile-photo-trigger');const dialog=zoom.nextElementSibling;assert.equal(dialog.querySelectorAll('img').length,0);await click(zoom);assert(dialog.open);assert.equal(dialog.querySelectorAll('img').length,1);await click(dialog.querySelector('.lightbox-close'));assert(!dialog.open);assert.equal(dialog.querySelectorAll('img').length,0);
await change(document.querySelector('.enquiry input'),'0');assert(document.querySelector('.enquiry button').disabled);
assert(JSON.parse(sessionStorage.getItem('slumbazen-viewed')).includes('PC-STD-ST370P-091'));
await click(document.querySelector('button[aria-label="Open main menu"]'));assert(document.querySelector('button[aria-label="Open main menu"]').getAttribute('aria-expanded')==='true');await act(async()=>document.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true})));assert(document.querySelector('button[aria-label="Open main menu"]').getAttribute('aria-expanded')==='false');
let clientRoutes=0;for(const lang of ['th','en','zh','ar','hi','nl','fr','lo','vi','de','ja','ko','id','ms','es','zh-hant'])for(const route of ['','collections','gallery','products/white-sheets','products/premium-colors','products/sets','towels','materials','what-is-tencel','sizes','hotels','delivery','contact','blog','bedding-finder']){await mount('/'+lang+(route?'/'+route+'/':'/'),lang);assert(document.querySelector('main h1')?.textContent);assert(!/\b(homePage|materialsPage|towelsPage|nav|footer|sizesPage)\.[A-Za-z.]+/.test(document.querySelector('main').textContent));assert.equal(document.documentElement.dir,lang==='ar'?'rtl':'ltr');clientRoutes++;}
await mount('/en/product/twl-std-12lbs-wht-01/','en');
const towelMessage=document.querySelector('.enquiry-preview').value;
assert(towelMessage.includes('12 lb'));
assert(towelMessage.includes('per dozen (12 towels) or another unit'));
assert(towelMessage.includes('Catalogue price: ฿407.00'));
assert(towelMessage.includes('27 × 54'));
await mount('/en/contact/?subject=BathMatInquiry&item=Hotel%20Bath%20Mat&dimensions=18x28in','en');assert(document.querySelector('.enquiry-preview').value.includes('Hotel Bath Mat'));assert(document.querySelector('.enquiry-preview').value.includes('18x28in'));
localStorage.setItem('i18nextLng','ar');await mount('/?subject=RequestSamplesB2B#main','ar');assert.equal(window.location.pathname,'/ar/');assert.equal(window.location.search,'?subject=RequestSamplesB2B');assert.equal(window.location.hash,'#main');await mount('/en/contact/','en');assert.equal(document.documentElement.lang,'en');
localStorage.setItem('i18nextLng','th');await mount('/','th');assert.equal(window.location.pathname,'/th/');assert(document.querySelector('main h1')?.textContent);

// Verified catalogue data alone drives fit suggestions; no length is invented.
const baseFit={width:'60',depth:'25',fabric:'cotton100',pattern:'plain'};
const fit=findBedding(baseFit);assert(fit.length>0);assert(fit.every(p=>p.productType.key==='fittedSheet'&&p.fabricType.key==='cotton100'));
assert.equal(findBedding({...baseFit,depth:'40'}).length,0);
assert.equal(findBedding({...baseFit,width:'65'}).length,0);
for(const lang of ['th','en','zh','ar','hi','nl','fr','lo','vi','de','ja','ko','id','ms','es','zh-hant']){assert.equal(Object.keys(shoppingCopy[lang]).length,Object.keys(shoppingCopy.en).length);assert.equal(deliveryWords[lang].length,deliveryWords.en.length);}
await mount('/en/bedding-finder/','en');await change(document.querySelector('.finder-fields select'),'60');await change(document.querySelector('.finder-fields input'),'25');await act(async()=>document.querySelector('.bedding-finder form').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})));assert(document.querySelector('.finder-results').textContent.includes('not confirmed fits'));assert(document.querySelector('.finder-results .product-card'));
await mount('/en/gallery/','en');await change(document.querySelector('input[type="search"]'),'PC-STD-ST370P-091');assert.equal(document.querySelectorAll('.product-card').length,1);assert(window.location.search.includes('q=PC-STD-ST370P-091'));assert.equal(document.head.querySelector('meta[name="robots"]').content,'noindex, follow');
await mount('/en/gallery/page/2/?q=cotton','en');await click(document.querySelector('.filters button'));assert.equal(window.location.pathname,'/en/gallery/');assert.equal(window.location.search,'');assert.equal(document.querySelector('.pagination span').textContent,'1 / 12');
await mount('/en/gallery/','en');
await change(document.querySelector('input[type="search"]'),'');const choices=[...document.querySelectorAll('.compare-toggle')];for(const e of choices.slice(0,3))await click(e);assert(choices[3].disabled);assert.equal(JSON.parse(sessionStorage.getItem('slumbazen-compare')).length,3);await click(document.querySelector('.comparison-dock button'));assert(document.querySelector('.comparison-dialog').open);assert(document.querySelector('.comparison-dialog').textContent.includes('threads per square inch'));const selectedIds=JSON.parse(sessionStorage.getItem('slumbazen-compare'));await click(document.querySelector('.comparison-dialog a.button'));assert(window.location.pathname==='/en/hotels/');assert.equal(document.querySelectorAll('.quote-items input').length,3);await change(document.querySelector('.quote-items input'),'24');assert(document.querySelector('.enquiry-preview').value.includes('Quantity: 24'));for(const id of selectedIds)assert(document.querySelector('.enquiry-preview').value.includes(id));await change(document.querySelector('.quote-items input'),'0');assert(document.querySelector('.inquiry-delivery button').disabled);await change(document.querySelector('.quote-items input'),'24');
await click(document.querySelector('.comparison-dock button.secondary'));assert.equal(document.querySelector('.comparison-dock'),null);assert.deepEqual(JSON.parse(sessionStorage.getItem('slumbazen-compare')),[]);
// A failed HTTP response and an unprocessed static form must never show success.
const trackedLeads=[];window.slumbazenTrackLead=language=>trackedLeads.push(language);
let received;await deliverInquiry({'form-name':'slumbazen-enquiry',message:'SKU A: 24',language:'th'},async (url,options)=>{received={url,options};return Response.json({received:true,submission_id:new URLSearchParams(options?.body).get('submission_id')})});assert.equal(received.url,'/api/enquiry');assert(new URLSearchParams(received.options.body).get('message')==='SKU A: 24');
await assert.rejects(()=>deliverInquiry({},async()=>new Response('Unavailable',{status:503})));
await assert.rejects(()=>deliverInquiry({},async()=>new Response('<body data-form-definition>',{status:200})));
await assert.rejects(()=>deliverInquiry({},async()=>{throw new Error('offline')}));
assert.deepEqual(trackedLeads,['th']);
await deliverInquiry({'form-name':'slumbazen-enquiry',message:'SKU A: 24',language:'th'},async(_url,options)=>Response.json({received:true,submission_id:new URLSearchParams(options.body).get('submission_id')}));assert.deepEqual(trackedLeads,['th'],'Confirmed receipt retries must not double-count leads');
await deliverInquiry({'bot-field':'spam',language:'en'},async(_url,options)=>Response.json({received:true,submission_id:new URLSearchParams(options?.body).get('submission_id')}));assert.deepEqual(trackedLeads,['th']);
window.slumbazenTrackLead=()=>{throw Error('analytics blocked')};
await deliverInquiry({language:'en'},async(_url,options)=>Response.json({received:true,submission_id:new URLSearchParams(options?.body).get('submission_id')}));
delete window.slumbazenTrackLead;
await deliverInquiry({language:'en'},async(_url,options)=>Response.json({received:true,submission_id:new URLSearchParams(options?.body).get('submission_id')}));
// Actual browser delivery helper + actual server receiver, with no network or leads.
const {receiveEnquiry}=await import('../server/enquiry.mjs');
const storageDescriptor=Object.getOwnPropertyDescriptor(globalThis,'sessionStorage');
const safeStorage=sessionStorage;const recordedReceipts=new Map();let forwarded=0,clientLeadCount=0;
window.slumbazenTrackLead=()=>clientLeadCount++;
const testStore={get:async key=>recordedReceipts.get(key)||null,setJSON:async(key,value,options={})=>{if(options.onlyIfNew&&recordedReceipts.has(key))return {modified:false};recordedReceipts.set(key,value);return {modified:true,etag:'fixture'}}};
let loseResponse=true;const retryIds=[];
const localReceiver=async(_url,options)=>{retryIds.push(new URLSearchParams(options.body).get('submission_id'));const response=await receiveEnquiry(new Request('https://www.slumbazen.com/api/enquiry',{method:'POST',headers:{...options.headers,origin:'https://www.slumbazen.com'},body:options.body}),{store:testStore,forward:async()=>{forwarded++;return new Response('accepted')}});if(loseResponse){loseResponse=false;throw Error('accepted response lost')}return response};
const retryFields={'form-name':'slumbazen-enquiry',name:'Fixture',email:'fixture@example.invalid',language:'fr',message:'Blocked storage retry fixture'};
try{
 Object.defineProperty(globalThis,'sessionStorage',{configurable:true,value:{getItem(){return null},setItem(){throw Error('quota denied')}}});
 await assert.rejects(()=>deliverInquiry(retryFields,localReceiver));
 await deliverInquiry(retryFields,localReceiver);await deliverInquiry(retryFields,localReceiver);
 assert.equal(new Set(retryIds).size,1);assert.equal(forwarded,1);assert.equal(clientLeadCount,1);
 Object.defineProperty(globalThis,'sessionStorage',{configurable:true,get(){throw Error('SecurityError: storage denied')}});
 await deliverInquiry({...retryFields,message:'Getter denied fixture'},localReceiver);assert.equal(forwarded,2);assert.equal(clientLeadCount,2);
 await deliverInquiry({...retryFields,message:'Independent signature fixture'},localReceiver);assert.equal(forwarded,3);assert.equal(new Set(retryIds).size,3);
}finally{Object.defineProperty(globalThis,'sessionStorage',storageDescriptor);delete window.slumbazenTrackLead}
const fixedNow=Date.now;let clock=fixedNow();Date.now=()=>clock;
try{
 const expiryFields={...retryFields,message:'Fixed receipt lifetime fixture'};const ids=[];
 const accept=async(_url,options)=>{const id=new URLSearchParams(options.body).get('submission_id');ids.push(id);return Response.json({received:true,submission_id:id})};
 await deliverInquiry(expiryFields,accept);
 const receiptKey=[...Array(safeStorage.length)].map((_,i)=>safeStorage.key(i)).find(key=>key.startsWith('slumbazen-receipt-')&&JSON.parse(safeStorage.getItem(key)).id===ids[0]);
 const created=JSON.parse(safeStorage.getItem(receiptKey)).created;
 clock+=23*3600000;await deliverInquiry(expiryFields,accept);assert.equal(JSON.parse(safeStorage.getItem(receiptKey)).created,created);assert.equal(ids[0],ids[1]);
 clock+=2*3600000;await deliverInquiry(expiryFields,accept);assert.notEqual(ids[1],ids[2]);
}finally{Date.now=fixedNow}
let oversizedRequests=0;const neverRequest=async()=>{oversizedRequests++;throw Error('must not dispatch')};
await assert.rejects(()=>deliverInquiry({...retryFields,message:'ก'.repeat(10000)},neverRequest),{name:'Error',message:'Enquiry exceeds delivery limits'});
await assert.rejects(()=>deliverInquiry({...retryFields,message:'a'.repeat(16001)},neverRequest));assert.equal(oversizedRequests,0);

// Customer flow regressions: URL restoration, corrupt drafts and deliberate clearing.
for(const malformed of ['null','[]','42','"old"','{broken']){
 sessionStorage.setItem('slumbazen-enquiry',malformed);
 await mount('/en/contact/','en');
 assert(document.querySelector('.enquiry-preview').value.includes('Quotation'));
}
await mount('/en/hotels/?items=twl-std-12lbs-wht-01,TWL-STD-12LBS-WHT-01,PC-STD-ST370P-091','en');
assert.equal(document.querySelectorAll('.quote-item').length,2);
await change(document.querySelector('.quote-items input'),'24');
await change(document.querySelector('.inquiry-delivery input[name="name"]'),'QA Customer');
await change(document.querySelector('.inquiry-delivery input[name="email"]'),'qa@example.invalid');
await click(document.querySelector('.quote-item button'));
assert.equal(document.querySelectorAll('.quote-item').length,1);
assert(!document.querySelector('.enquiry-preview').value.includes('TWL-STD-12LBS-WHT-01'));
await mount(window.location.pathname+window.location.search,'en');
assert.equal(document.querySelector('.inquiry-delivery input[name="email"]').value,'qa@example.invalid');
await click(document.querySelector('.enquiry .actions button.secondary'));
assert(!window.location.search.includes('items='));
assert.equal(document.querySelectorAll('.quote-item').length,0);
assert.equal(document.querySelector('.inquiry-delivery input[name="email"]').value,'');
await mount('/en/hotels/?subject=RequestSamplesB2B','en');
await change(document.querySelector('.enquiry select'),'quote');
assert(!window.location.search.includes('subject='));
await mount(window.location.pathname+window.location.search,'en');
assert.equal(document.querySelector('.enquiry select').value,'quote');
await mount('/en/bedding-finder/?width=60&depth=25&length=200&fit=1','en');
assert.equal(document.querySelector('.finder-fields input').value,'25');
assert.equal(document.querySelectorAll('.finder-fields input')[1].value,'200');
assert(document.querySelector('.finder-results .product-card'));
await click(document.querySelector('.finder-results .product-card a'));
assert(document.querySelector('.enquiry-preview').value.includes('200'));
assert(document.querySelector('.enquiry-preview').value.includes('25'));
assert.equal(findBedding({...baseFit,depth:'-1'}).length,0);
assert.equal(findBedding({...baseFit,length:'NaN'}).length,0);
console.log(JSON.stringify({corruptDraftRecovery:true,quoteSkuDeduplication:true,removeQuoteItem:true,contactRestoration:true,clearQuoteUrl:true,changedSampleIntentRetained:true,finderRefreshAndMeasurementHandoff:true,invalidMeasurementsRejected:true}));
// Client metadata updates with navigation and matches the same source as prerender.
await mount('/zh/hotels/','zh');assert.equal(document.documentElement.lang,'zh-Hans');const expected=pageSEO('hotels','zh');assert.equal(document.head.querySelector('meta[property="og:image"]').content,expected.image);assert.equal(document.head.querySelector('meta[name="description"]').content,expected.description);assert.equal(document.head.querySelector('link[rel="canonical"]').href,expected.canonical);assert.deepEqual(JSON.parse(document.head.querySelector('script[type="application/ld+json"]').textContent),expected.graph);assert.equal(document.head.querySelector('meta[property="og:title"]').content,expected.title);assert.equal(document.head.querySelectorAll('link[hreflang]').length,languages.length+1);
await act(async()=>root.unmount());
const {renderToString}=await import('react-dom/server');const {MemoryRouter}=await import('react-router-dom');const {hydrateRoot}=await import('react-dom/client');let hydratedRoutes=0;const recoveries=[];
for(const lang of ['th','en','zh','ar','hi','nl','fr','lo','vi','de','ja','ko','id','ms','es','zh-hant'])for(const route of ['', 'towels/', 'product/pc-std-st370p-091/']){const url='/'+lang+'/'+route;dom.reconfigure({url:'https://slumbazen.netlify.app'+url});await loadLocale(lang);await loadRoute(route.replace(/\/+$/,''));const el=document.getElementById('root');el.innerHTML=renderToString(React.createElement(MemoryRouter,{initialEntries:[url]},React.createElement(SiteRoutes)));await act(async()=>{root=hydrateRoot(el,React.createElement(App),{onRecoverableError:e=>recoveries.push(e.message)});await new Promise(r=>setTimeout(r,20))});assert(el.querySelector('main h1'));await act(async()=>root.unmount());hydratedRoutes++;}assert.deepEqual(recoveries,[]);
// Invalid optional room counts expose the same localized error used by quantities.
await mount('/en/hotels/','en');const rooms=document.querySelector('.hospitality-fields input[type="number"]');await change(rooms,'0');assert.equal(rooms.getAttribute('aria-invalid'),'true');assert.equal(rooms.getAttribute('aria-describedby'),'enquiry-validation');assert(document.querySelector('.inquiry-delivery button').disabled);assert(document.getElementById('enquiry-validation').textContent.trim());await change(rooms,'12');assert.equal(rooms.getAttribute('aria-invalid'),'false');assert.equal(rooms.getAttribute('aria-describedby'),null);await act(async()=>root.unmount());

// Execute the real browser entry against Thai prerendered HTML reached by an old Arabic hash link.
// The hash transition must use a fresh render rather than hydrating the old language's document.
dom.reconfigure({url:'https://slumbazen.netlify.app/th/?subject=RequestSamplesB2B&item=Legacy%20fixture#/ar/hotels'});await loadLocale('th');const entryRoot=document.getElementById('root');entryRoot.dataset.prerendered='true';entryRoot.innerHTML=renderToString(React.createElement(MemoryRouter,{initialEntries:['/th/']},React.createElement(SiteRoutes)));
await build({entryPoints:['index.tsx'],outfile:'.interaction-bootstrap.mjs',bundle:true,platform:'node',format:'esm',packages:'external',loader:{'.css':'empty'}});
const entryErrors=[];const previousError=console.error;console.error=(...args)=>entryErrors.push(args.map(String).join(' '));try{await act(async()=>{await import('../.interaction-bootstrap.mjs');await new Promise(r=>setTimeout(r,60))});}finally{console.error=previousError;}
assert.equal(window.location.pathname,'/ar/hotels');assert.equal(window.location.search,'?subject=RequestSamplesB2B&item=Legacy+fixture');assert.equal(window.location.hash,'');assert.equal(document.documentElement.lang,'ar');assert.equal(document.documentElement.dir,'rtl');assert(entryRoot.querySelector('main h1'));assert.deepEqual(entryErrors,[]);
console.log(JSON.stringify({simulatedDOM:true,legacyHashStartup:true,legacyEnquiryQueryPreserved:true,roomsValidationAssociated:true,clientRoutes,hydratedRoutes,finderVerifiedDimensions:true,comparisonLimitAndClear:true,quoteCarryover:true,search:true,deliveryFailureAndSuccess:true,clientMetadataParity:true,blockedStorageRetryDeduplicated:true,fixedReceiptExpiry:true,unicodePayloadPreflight:true,catalogueResetPageOne:true,sampleIntent:true,draftQuantityAndRequirements:true,asyncLanguageSwitchAndRTL:true,queryPreserved:true,copyPayload:true,dimensions:true,dialogComponentOpenClose:true,lazyDialogImage:true,quantityValidation:true,recentlyViewed:true,menuEscape:true}));
