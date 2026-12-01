import {galleryPage} from './cataloguePages';
import {homeEducationImages,homeEducationImage} from './homeEducationImages';
import {localeDictionary} from './localeResources';
import {languageTag} from './localization';
import {copy,languages} from './content';
import {products} from './products';
import {productDescription,productSchema,productSizeLabel,productFacts} from './catalogueSpecs';
import {shoppingCopy} from './shoppingCopy';
export const siteOrigin='https://www.slumbazen.com';
const pagePaths=['','collections','gallery','products/white-sheets','products/premium-colors','products/sets','towels','materials','what-is-tencel','sizes','hotels','delivery','contact','blog','bedding-finder'];
const keys=['home','collections','gallery','whiteSheets','premiumColors','beddingSets','towels','materials','whatIsTencel','sizes','hotels','deliveryWarranty','contact','blog','beddingFinder'];
const imagePaths=['editorial/quiet-bedroom.webp','restored-712794140946.webp','catalogue-00.webp','products/fs-s35-c260s-003.webp','editorial/colors.webp','editorial/set.webp','editorial/terry-detail.webp','catalogue-00.webp','editorial/care.webp','restored-b7b2f7faacfb.webp','editorial/hospitality-room.webp','editorial/packing.webp','logo.png','editorial/textile.webp','editorial/selection-details.webp'];
const articleKeys=['sheetCare','cottonFabrics','hospitalityTowels'];
const articles=['sheet-care','cotton-fabrics','hospitality-towels'];
export function pageSEO(path:string,lang:string){
 const c=copy[lang]||copy.th;const w=shoppingCopy[lang]||shoppingCopy.th;const listingPage=galleryPage(path);const i=pagePaths.indexOf(listingPage?'gallery':path);const article=path.startsWith('blog/')?articles.indexOf(path.slice(5)):-1;const p=path.startsWith('product/')?products.find(p=>p.id.toLowerCase()===path.slice(8).toLowerCase()):undefined;const exists=(i>=0||article>=0||!!p)&&languages.includes(lang as any);
 const localized=localeDictionary(lang).seo?.[article>=0?articleKeys[article]:keys[i]];
 const europeanSize=p&&(lang==='nl'||lang==='fr')&&productFacts(p).fitted
  ? new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(productFacts(p).nominal!*2.54)+' cm'
  : p?productSizeLabel(p,lang):'';
 const pageWords=localeDictionary(lang).paginationCopy;const titlePrefix=listingPage>1?pageWords.label.replace('{page}',String(listingPage))+' · ':'';
 const title=titlePrefix+(p?`${p.productType[lang as 'en']} · ${lang==='nl'||lang==='fr'?europeanSize:productSizeLabel(p,lang)} · ${p.fabricType[lang as 'en']} · ${p.id}`:localized?.title|| (article>=0?c.articles[article]:path==='bedding-finder'?w.finder:c.titles[i]||c.notFound));
 const text=path==='bedding-finder'?w.finderIntro:i===0?w.heroIntro:i===4?c.colorText:i===5?c.setText:i===6?c.towelText:i===7?c.fabricText:i===8?c.tencelText:i===9?c.sizesText:i===10?c.b2bText:i===11?c.policyText:i===12?c.contactText:i===13?c.articles.join(' · '):article>=0?[c.care,c.cotton,c.towels][article][0]:c.homeText;
 const description=titlePrefix+(p?productDescription(p,lang).meta:localized?.description||`${title}. ${text}`);
 const canonical=`${siteOrigin}/${lang}/${path?path+'/':''}`;const image=siteOrigin+(p?.imageUrl|| '/assets/'+(article>=0?['editorial/care.webp','editorial/textile.webp','editorial/towels.webp'][article]:imagePaths[i]||'editorial/quiet-bedroom.webp'));
 const schema:any=p?productSchema(p,lang,siteOrigin):{'@type':article>=0?'Article':'WebPage',name:title,url:canonical,inLanguage:languageTag(lang),description,'@id':canonical+'#page'};
 if(article>=0)Object.assign(schema,{headline:title,image,datePublished:'2026-10-25',author:{'@type':'Organization',name:'SlumbaZEN','@id':siteOrigin+'/#organization'}});
 const crumbs=[{name:c.nav[0],item:siteOrigin+'/'+lang+'/'}];if(listingPage>1)crumbs.push({name:c.titles[2],item:siteOrigin+'/'+lang+'/gallery/'});if(p)crumbs.push({name:c.titles[2],item:siteOrigin+'/'+lang+'/gallery/'});if(article>=0)crumbs.push({name:c.titles[13],item:siteOrigin+'/'+lang+'/blog/'});if(path)crumbs.push({name:title,item:canonical});

 const organization={'@type':'Organization','@id':siteOrigin+'/#organization',name:'SlumbaZEN',url:siteOrigin,logo:siteOrigin+'/assets/logo.png',address:{'@type':'PostalAddress',streetAddress:'919/1 JTC Building, B1-BB038, Silom 19, Silom Road',addressLocality:'Bangrak',addressRegion:'Bangkok',postalCode:'10500',addressCountry:'TH'},contactPoint:{'@type':'ContactPoint',telephone:'+66818519922',contactType:'customer service'}};
 const website={'@type':'WebSite','@id':siteOrigin+'/#website',name:'SlumbaZEN',url:siteOrigin,inLanguage:languages.map(languageTag),publisher:{'@id':organization['@id']}};
 const breadcrumb={'@type':'BreadcrumbList','@id':canonical+'#breadcrumb',itemListElement:crumbs.map((v,n)=>({'@type':'ListItem',position:n+1,...v}))};
 const page:any=p?{'@type':'ItemPage','@id':canonical+'#page',name:title,url:canonical,description,inLanguage:languageTag(lang),mainEntity:{'@id':canonical+'#product'}}:schema;
 Object.assign(page,{isPartOf:{'@id':website['@id']},publisher:{'@id':organization['@id']},breadcrumb:{'@id':breadcrumb['@id']},primaryImageOfPage:{'@type':'ImageObject',url:image}});
 if(!p&&article<0)page['@type']=listingPage?'CollectionPage':path==='contact'?'ContactPage':['collections','gallery','products/white-sheets','products/premium-colors','products/sets','towels','blog'].includes(path)?'CollectionPage':'WebPage';
 if(p)schema['@id']=canonical+'#product';
 const nodes:any[]=[page,...(p?[schema]:[]),...(crumbs.length>1?[breadcrumb]:[]),organization,website];
 if(crumbs.length<2)delete page.breadcrumb;
 // These questions and answers are rendered in the materials guide.
 if(path==='materials'){
  const questions=localeDictionary(lang).materialsPage?.faq;
  if(questions)nodes.push({'@type':'FAQPage','@id':canonical+'#faq',inLanguage:languageTag(lang),isPartOf:{'@id':canonical+'#page'},mainEntity:[1,2,3,4].map(n=>({'@type':'Question',name:questions['item'+n].q,acceptedAnswer:{'@type':'Answer',text:questions['item'+n].a}}))});
 }
 if(path===''&&exists){
  const images=homeEducationImages.map((_name,index)=>{const data=homeEducationImage(index,lang);return {'@type':'ImageObject','@id':canonical+'#fabric-image-'+(index+1),contentUrl:siteOrigin+data.src,url:siteOrigin+data.src,name:data.title,description:data.description,caption:data.alt,inLanguage:languageTag(lang),width:1600,height:960,encodingFormat:'image/webp',isPartOf:{'@id':canonical+'#page'}};});
  page.hasPart=images.map(img=>({'@id':img['@id']}));nodes.push(...images);
 }
 const graph={'@context':'https://schema.org','@graph':nodes};

 return {title,description,canonical,image,graph,exists,article,locale:({th:'th_TH',en:'en_GB',zh:'zh_CN',ar:'ar',hi:'hi_IN',nl:'nl_NL',fr:'fr_FR',lo:'lo_LA',vi:'vi_VN',de:'de_DE',ja:'ja_JP',ko:'ko_KR',id:'id_ID',ms:'ms_MY',es:'es_ES','zh-hant':'zh_TW'} as Record<string,string>)[lang],headings:localized?.headings||[],alternates:exists?[...languages.map(l=>({lang:languageTag(l),url:`${siteOrigin}/${l}/${path?path+'/':''}`})),{lang:'x-default',url:`${siteOrigin}/th/${path?path+'/':''}`}]:[]};
}
