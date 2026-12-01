import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {paths,articleSlugs} from '../App';
import {languages,copy} from '../content';
import {products} from '../products';
import {loadLocale} from '../localeResources';
import {cataloguePagePaths} from '../cataloguePages';
import {pageSEO} from '../seo';
import {productSpecificationRows,productDescription} from '../catalogueSpecs';
await Promise.all(languages.map(loadLocale));
const records=[];
for(const lang of languages)for(const path of [...paths,...articleSlugs.map(s=>'blog/'+s),...products.map(p=>'product/'+p.id.toLowerCase()),...cataloguePagePaths]){
 const meta=pageSEO(path,lang),p=products.find(p=>path==='product/'+p.id.toLowerCase()),c=copy[lang];
 const article=articleSlugs.indexOf(path.slice(5));
 const record={path:`/${lang}/${path?path+'/':''}`,locale:lang,source:meta.canonical,title:meta.title,fact:meta.description+(p?' '+productDescription(p,lang).description+' '+productDescription(p,lang).selection+' '+JSON.stringify(productSpecificationRows(p,lang)):path==='materials'?' '+c.fabricText+' '+c.threadText:path==='what-is-tencel'?' '+c.tencelText:path==='delivery'?' '+c.policyText:article>=0?' '+[c.care,c.cotton,c.towels][article].join(' '):''),...(p?{sku:p.id,commerce:{sku:p.id,currency:'THB',price:p.price,unit:'Catalogue reference; sales unit unconfirmed'}}:{})};records.push(record);
}
const output=path.resolve(process.argv[2]||'../kris-portfolio-chatbot','service/slumbazen-catalogue.json');fs.mkdirSync(path.dirname(output),{recursive:true});
fs.writeFileSync(output,JSON.stringify({reviewed:'2026-12-01',storefrontCommit:process.env.SLUMBAZEN_RELEASE_SHA||execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),records}));
console.log({records:records.length,products:products.length,locales:languages.length});
