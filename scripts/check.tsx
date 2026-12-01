import {cataloguePagePaths} from '../cataloguePages';
import {loadRoute} from '../routeResources';
import {fontStylesheet} from '../fonts';
import {languageTag,preferredLanguage} from '../localization';
import {pageSEO} from '../seo';
import {gzipSync} from 'node:zlib';
import {productSpecificationRows,productSizeLabel,catalogueWords,catalogueSizeDimensions,productFacts,productDescription} from '../catalogueSpecs';
import {loadLocale} from '../localeResources';
import React from 'react';import {renderToString} from 'react-dom/server';import {MemoryRouter} from 'react-router-dom';import assert from 'node:assert/strict';import fs from 'node:fs';import {SiteRoutes,paths,articleSlugs} from '../App';import {copy,languages} from '../content';import {products} from '../products';
await Promise.all(languages.map(loadLocale));
await Promise.all([...paths, 'product/' + products[0].id.toLowerCase()].map(loadRoute));
const keys=Object.keys(copy.en).sort();for(const lang of languages){assert.deepEqual(Object.keys(copy[lang]).sort(),keys,lang+' translation keys');for(const key of keys){assert.notEqual(copy[lang][key],undefined);if(Array.isArray(copy.en[key]))assert.equal(copy[lang][key].length,copy.en[key].length,lang+key)}}
assert.equal(new Set(products.map(p=>p.id)).size,products.length);
let count=0;for(const lang of languages)for(const route of [...paths,...cataloguePagePaths,...articleSlugs.map(s=>'blog/'+s),...products.map(p=>'product/'+p.id.toLowerCase())]){const url='/'+lang+(route?'/'+route:'');const html=fs.readFileSync('dist'+url+'/index.html','utf8');assert.match(html,/<h1\b/);assert.match(html,new RegExp(`<html lang="${languageTag(lang)}"`));assert(!html.includes('cimode'));assert(!html.includes('threads per 10 cm'));assert(!html.includes('Article Coming Soon'));assert(!html.includes('line.me/R/msg'));const schemas=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)];for(const [,data]of schemas){const d=JSON.parse(data);for(const node of d['@graph']||[d]){assert(!node.offers);assert(!node.aggregateRating)}}for(const [,src]of html.matchAll(/<img[^>]*src="([^"]+)"/g)){assert(src.startsWith('/assets/'),src);assert(fs.existsSync('dist'+src),src)}count++;}
const render=(url:string)=>renderToString(<MemoryRouter initialEntries={[url]}><SiteRoutes/></MemoryRouter>);
const cotton=render('/en/gallery?fabric=Cotton');assert(cotton.includes('Cotton'));assert(!cotton.includes('Cotton 100%'));assert(!cotton.includes('class="sku" dir="ltr">FS-S35-ST'));
const none=render('/en/gallery?color=red');assert(none.includes(copy.en.empty));assert(!none.includes('class="product-card"'));
const white=render('/en/gallery?color=white');assert(white.includes('class="product-card"'));
for(const lang of languages)for(const route of paths)assert(!render('/'+lang+'/'+route+'/').includes('<h1>'+copy[lang].notFound+'</h1>'),lang+route+' trailing slash');
for(const p of products)assert(!render('/en/product/'+p.id.toLowerCase()+'/').includes('<h1>'+copy.en.notFound+'</h1>'),p.id+' lowercase');
assert(render('/en/product/unknown').includes('404'));
console.log(JSON.stringify({localizedRoutes:count,products:products.length,languages:languages.length,translationFields:keys.length,staticImages:true,filterQueries:true,structuredData:true}));

const metaByLang:Record<string,Set<string>>={};const recommendationsByLang:Record<string,Set<string>>={};for(const lang of languages){const set=new Set<string>();const recs=new Set<string>();metaByLang[lang]=set;recommendationsByLang[lang]=recs;for(const p of products){const html=fs.readFileSync('dist/'+lang+'/product/'+p.id.toLowerCase()+'/index.html','utf8');const meta=html.match(/<meta name="description" content="([^"]+)"/)![1];assert(!set.has(meta),lang+' duplicate product meta '+p.id);set.add(meta);const recommendation=productDescription(p,lang).selection;assert(!recs.has(recommendation),lang+' duplicate product recommendation '+p.id);recs.add(recommendation);assert(html.includes('product-recommendation'));assert(html.includes('product-specifications'));assert(html.includes('product-questions'));assert(html.includes(p.id));assert(!html.includes('AI-generated styling illustration'));assert(!html.includes('threads per 10cm'));}assert.equal(recs.size,products.length,lang+' recommendation coverage');for(const route of ['towels','hotels']){const html=fs.readFileSync('dist/'+lang+'/'+route+'/index.html','utf8');assert(html.includes('original-gallery'));if(route==='towels'){assert(html.includes('first-wash'));assert(html.includes('towel-care'));assert(html.includes('27'));assert(html.includes('54'));}else assert(html.includes('expert-hotel-advice'));}}
console.log(JSON.stringify({uniqueLocalizedProductMeta:products.length*languages.length,restoredTowelsAndHotelsInAllLanguages:true}));

const activeSections=['seo','selectionGuide','homePage','collectionsPage','whiteSheetsPage','premiumColorsPage','beddingSetsPage','materialsPage','whatIsTencelPage','sizesPage','deliveryWarrantyPage','hotelsPage','towelsPage','nav','footer','contactPage'];
const flatten=(x:any,p=''):Record<string,any>=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).flatMap(([k,v])=>Object.entries(flatten(v,p?p+'.'+k:k)))):{[p]:x};
const english=flatten(JSON.parse(fs.readFileSync('public/locales/en/translation.json','utf8')));const active=Object.keys(english).filter(k=>activeSections.includes(k.split('.')[0]));
for(const lang of languages){const actual=flatten(JSON.parse(fs.readFileSync('public/locales/'+lang+'/translation.json','utf8')));for(const key of active){assert(key in actual,lang+' missing '+key);const variables=(s:string)=>[...String(s).matchAll(/{{(.*?)}}/g)].map(m=>m[1]).sort();assert.deepEqual(variables(actual[key]),variables(english[key]),lang+' interpolation '+key);}}
console.log(JSON.stringify({restoredCustomerFacingKeys:active.length,restoredLocaleGaps:0,interpolationChecked:true}));

for(const lang of languages){const dims=catalogueSizeDimensions(lang);assert.equal(dims.length,12);assert(dims.every(Boolean));assert(dims[3].includes('20'));assert(dims[3].includes('30'));}assert.equal(productFacts(products.find(p=>p.id==='PC-STD-ST370P-091')!).width,20);

// Crawlable links, metadata parity and explicit transfer-size budgets.
let linkCount=0;
const sitemapDocument=fs.readFileSync('dist/sitemap.xml','utf8');
const sitemapAlternates=new Set([...sitemapDocument.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)].map(match=>match[1]+'\0'+match[2]));
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
for(const lang of languages)for(const route of [...paths,...cataloguePagePaths,...articleSlugs.map(s=>'blog/'+s),...products.map(p=>'product/'+p.id.toLowerCase())]){
 const file='dist/'+lang+'/'+(route?route+'/':'')+'index.html';const html=fs.readFileSync(file,'utf8');const seo=pageSEO(route,lang);
 assert(html.includes('<meta name="description" content="'+esc(seo.description)+'">'),file+' metadata: '+seo.description);
 assert(html.includes('<link rel="canonical" href="'+seo.canonical+'">'));
 assert(html.includes('<meta property="og:image" content="'+seo.image+'">'));
 assert(html.includes('<title>'+esc(seo.title)+' | SlumbaZEN</title>'));
 assert(html.includes('<meta property="og:title" content="'+esc(seo.title)+'">'));
 assert(html.includes('<meta name="twitter:title" content="'+esc(seo.title)+'">'));
 assert(fs.existsSync('dist'+new URL(seo.image).pathname),file+' missing social image');
 assert.equal(seo.alternates.length,languages.length+1);
 for(const alt of seo.alternates){assert(html.includes('<link rel="alternate" hreflang="'+alt.lang+'" href="'+alt.url+'">'));assert(sitemapAlternates.has(alt.lang+'\0'+alt.url));}
 assert(html.includes('data-prerendered="true"'));
 for(const [,href]of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)){
  if(!href.startsWith('/')||href.startsWith('//'))continue;const u=new URL(href.replace(/&amp;/g,'&'),'https://www.slumbazen.com');if(u.pathname==='/')continue;
  const target='dist'+u.pathname.replace(/\/?$/,'/')+'index.html';assert(fs.existsSync(target),file+' broken '+href);if(u.hash)assert(fs.readFileSync(target,'utf8').includes('id="'+decodeURIComponent(u.hash.slice(1))+'"'),file+' anchor '+href);linkCount++;
 }
}
const entryHtml=fs.readFileSync('dist/en/collections/index.html','utf8');const entry=entryHtml.match(/src="\/assets\/(index-[^"]+\.js)"/)?.[1];const css=entryHtml.match(/href="\/assets\/(index-[^"]+\.css)"/)?.[1];assert(entry&&css,'Built HTML must reference its current bundles');const jsGzip=gzipSync(fs.readFileSync('dist/assets/'+entry)).length;const cssGzip=gzipSync(fs.readFileSync('dist/assets/'+css)).length;
assert(jsGzip<120000,'Main JavaScript gzip budget');// Unicode-ranged Sarabun faces cover all 16 locale versions.
assert(cssGzip<16500,'CSS gzip budget (16 locales with ranged fonts)');
for(const name of ['quiet-bedroom','selection-details']){assert(fs.statSync('dist/assets/editorial/'+name+'.webp').size<120000);assert(fs.statSync('dist/assets/editorial/'+name+'-640.webp').size<40000)}
const form=fs.readFileSync('dist/__forms.html','utf8');for(const field of ['form-name','name','email','message','language','bot-field'])assert(form.includes('name="'+field+'"'));assert(form.includes('data-netlify="true"'));
console.log(JSON.stringify({internalLinks:linkCount,brokenLinks:0,metadataParity:true,mainJsGzip:jsGzip,cssGzip,formDefinition:true}));

// Counts must match the original SKU record; towels never acquire a thread count.
for(const p of products){const raw=productFacts(p).raw;const expected=Number(raw.spec.match(/(\d+)\s*Thread Count/i)?.[1]||0);assert.equal(p.threadCount,expected,p.id);for(const lang of languages){const html=fs.readFileSync('dist/'+lang+'/product/'+p.id.toLowerCase()+'/index.html','utf8');if(expected){assert(html.includes('threads per square inch'),p.id+' schema unit');assert(html.includes('"value":'+expected),p.id+' count');}else assert(!html.includes('"unitText":"threads per square inch"'),p.id+' no TC');}}
console.log(JSON.stringify({catalogueThreadCounts:products.filter(p=>p.threadCount).length,ownerConfirmedUnit:'threads per square inch',localizedThreadCountPages:products.filter(p=>p.threadCount).length*languages.length}));

// Each SKU has its own responsive illustration while supplier assets remain intact.
assert.equal(new Set(products.map(p=>p.imageUrl)).size,products.length);
for(const p of products){
 assert(p.imageIllustrative&&p.originalImageUrl);
 assert(fs.existsSync('public'+p.originalImageUrl));
 assert(fs.existsSync('public'+p.imageUrl));
 assert(fs.existsSync('public'+p.imageUrl!.replace('.webp','-400.webp')));
 for(const lang of languages){const html=fs.readFileSync('dist/'+lang+'/product/'+p.id.toLowerCase()+'/index.html','utf8');assert(html.includes(p.imageUrl!));assert(html.includes('photo-disclosure'));}
}
console.log(JSON.stringify({uniqueSkuIllustrations:products.length,responsiveProductImages:products.length*2,originalAssetsPreserved:true,localizedImageDisclosure:true}));

// Preserve every listed dimension and the sales-unit caveat across all consumers.
const evidence=JSON.parse(fs.readFileSync('data/product-verification-gaps.json','utf8'));
assert.equal(evidence.products.length,products.length);
for(const p of products){
 const f=productFacts(p);
 const record=evidence.products.find((record:any)=>record.sku===p.id);
 assert(record,p.id+' evidence record');
 assert.equal(p.price,f.raw.price,p.id+' catalogue price preserved');
 assert(record.unconfirmed.includes('salesPackContents'));
 for(const lang of languages){
  const rows=productSpecificationRows(p,lang);
  assert.equal(new Set(rows.map(([label])=>label)).size,rows.length);
  assert(rows.every(([label,value])=>label&&value&&!value.includes('undefined')));
  assert(rows.some(([label,value])=>label===catalogueWords[lang].salesUnit&&value===catalogueWords[lang].salesPending));
  assert.equal(productSchemaSize(p,lang),productSizeLabel(p,lang));
  if(p.productType.key==='pillowCase')assert.equal(f.dimensions?.join(','),'20,30,6');
  if(f.fitted){assert.equal(f.length,undefined);assert.equal(f.width,undefined);}
  if(p.productType.key==='bolsterCase'){assert.equal(f.width,undefined);assert.equal(f.length,undefined);}
 }
}
function productSchemaSize(p:typeof products[number],lang:string){
 const html=fs.readFileSync('dist/'+lang+'/product/'+p.id.toLowerCase()+'/index.html','utf8');
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
 return graph['@graph'].find((node:any)=>node['@type']==='Product').size;
}
console.log(JSON.stringify({reviewedSkus:products.length,sharedSpecificationLocales:products.length*languages.length,pillowThirdDimensionPreserved:true,unknownSalesUnitsExplicit:true,cataloguePricesConsistent:true}));

// Search terms can span attributes and remain meaningful after changing language.
const multiTermSearch=render('/en/gallery?q=white%20towel');
assert(multiTermSearch.includes('TWL-STD-12LBS-WHT-01'));
assert(!multiTermSearch.includes('class="sku" dir="ltr">FS-'));
const thaiSearch=render('/th/gallery?q='+encodeURIComponent('ผ้าปู รัดมุม 5 ฟุต'));
assert(thaiSearch.includes('FS-Q50-'));
assert(!thaiSearch.includes('class="sku" dir="ltr">FS-K60-'));
assert(render('/ar/gallery?q=white%20towel').includes('TWL-STD-12LBS-WHT-01'));
console.log(JSON.stringify({multiTermSearchAcrossAttributes:true,searchRetainedAcrossLanguages:true}));

for(const lang of languages){assert.equal(preferredLanguage('/'+lang+'/contact/','en',['ar']),lang);assert.equal(preferredLanguage('/',lang,['en-US']),lang);}
assert.equal(preferredLanguage('/',null,['fr-FR','zh-Hans-CN']),'fr');
assert.equal(preferredLanguage('/','invalid',['ar-SA']),'ar');
assert.equal(preferredLanguage('/',null,['fr-FR']),'fr');
assert.equal(preferredLanguage('/en/hotels/',null,['th-TH']),'en');
assert.deepEqual(pageSEO('unknown','th').alternates,[]);
assert(fs.readFileSync('dist/404.html','utf8').includes('content="noindex, follow"'));
assert(fs.readFileSync('dist/index.html','utf8').includes('aria-label="Choose language"'));
for(const lang of languages)for(const slug of articleSlugs){const seo=pageSEO('blog/'+slug,lang);assert.equal(seo.headings.length,3);assert(seo.headings.every((v:string)=>v.length>3));}
console.log(JSON.stringify({stage5:{metadataRoutes:count,reciprocalAlternates:languages.length+1,articleHeadings:languages.length*9,languagePriority:true,socialImagesExist:true}}));

// Route splitting must retain real HTML, localized fonts and retry-safe module caches.
for(const lang of languages)for(const route of paths){const html=fs.readFileSync('dist/'+lang+'/'+(route?route+'/':'')+'index.html','utf8');assert.equal(html.includes('id="locale-font"'), Boolean(fontStylesheet(lang)));if(fontStylesheet(lang))assert(html.includes(esc(fontStylesheet(lang))));assert(!html.includes('family=Sarabun:wght@400;500;600;700&amp;family='));}
assert(!fs.readFileSync('dist/assets/'+css,'utf8').includes('@import'));
assert(fs.existsSync('dist/assets/logo.webp'));assert(fs.existsSync('dist/assets/logo.png'));
assert(fs.statSync('dist/assets/logo.webp').size<fs.statSync('dist/assets/logo.png').size);
const allFiles:string[]=[];function outputFiles(dir:string){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const dest=dir+'/'+entry.name;if(entry.isDirectory())outputFiles(dest);else allFiles.push(dest);}}outputFiles('dist');
assert(!allFiles.some(file=>file.endsWith('.map')),'No production source maps');
const secretPattern=/(?:AKIA[0-9A-Z]{16}|sk-(?:proj-)?[a-zA-Z0-9_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{36})/;
for(const file of allFiles.filter(file=>/\.(?:html|js|css|json|txt)$/.test(file)))assert(!secretPattern.test(fs.readFileSync(file,'utf8')),'Possible secret in '+file);
const config=fs.readFileSync('netlify.toml','utf8');assert(config.includes('max-age=31536000, immutable'));assert(!/for = "\/assets\/\*"/.test(config),'Stable image URLs must not be cached immutably');
assert(render('/en/constructor/').includes('404'));assert(render('/en/__proto__/').includes('404'));
console.log(JSON.stringify({stage6:{mainJsBudget:120000,fontsByLanguage:true,routeHTMLPreserved:count,originalLogoPreserved:true,productionSourceMaps:0,credentialPatternMatches:0,stableImageCacheSafe:true}}));

// Expanded language/script, imagery and supported-locale regression checks.
assert.equal(preferredLanguage('/zh-hant/contact/','zh',['en']),'zh-hant');
assert.equal(preferredLanguage('/',null,['zh-HK']),'zh-hant');
assert.equal(preferredLanguage('/',null,['zh-TW']),'zh-hant');
assert.equal(preferredLanguage('/',null,['ja-JP']),'ja');
assert(render('/invalid/').includes('404'));
for(const lang of languages){
 const home=pageSEO('',lang);const graph=home.graph['@graph'];assert.equal(graph.filter((node:any)=>node['@type']==='ImageObject').length,4);assert(!graph.some((node:any)=>node['@type']==='BreadcrumbList'));
 const html=fs.readFileSync('dist/'+lang+'/index.html','utf8');assert.equal((html.match(/class="why-us-image"/g)||[]).length,4);
 for(const node of graph.filter((node:any)=>node['@type']==='ImageObject')){assert(node.name&&node.description&&node.caption);assert.equal(node.width*3,node.height*5);}
 for(const language of languages)assert(html.includes('href="/'+language+'/"'),'Crawlable language link '+language);
}
for(const route of paths.filter(Boolean))for(const lang of languages){const breadcrumbs=pageSEO(route,lang).graph['@graph'].filter((node:any)=>node['@type']==='BreadcrumbList');assert(breadcrumbs.every((node:any)=>node.itemListElement.length>=2));}
const priceRows=fs.readFileSync('docs/catalogue-price-update-2026-12-01.csv','utf8').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));assert.equal(priceRows.length,106);for(const [sku,before,after] of priceRows){const product=products.find(p=>p.id===sku)!;assert(product);assert.equal(Math.round(Number(before)*185),Math.round(Number(after)*100));assert.equal(product.price,Number(after));}
console.log(JSON.stringify({sixteenLocales:true,scriptPreference:true,localizedHomepageImages:64,priceRevisions:106,crawlableLanguageLinks:true,homepageBreadcrumbsOmitted:true}));

assert.equal(fs.readFileSync('dist/googleaa0c747b7e073694.html','utf8').trim(),'google-site-verification: googleaa0c747b7e073694.html');
