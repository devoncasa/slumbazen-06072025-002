import {photographyCopy} from './productPhotography';
import React,{createContext,useContext,useEffect,useRef,useState} from 'react';
import {Link,useSearchParams,useLocation} from 'react-router-dom';
import {products} from './products';
import type {Product} from './data/galleryData';
import {copy} from './content';
import {productSpecificationRows,formatTHB,productFacts,productSizeLabel,specWords,nominalMattressWidthLabel,threadCountLabel} from './catalogueSpecs';
import {shoppingCopy} from './shoppingCopy';

const Selection=createContext<{ids:string[],toggle:(id:string)=>void,clear:()=>void}>({ids:[],toggle:()=>{},clear:()=>{}});
export function SelectionProvider({children}:{children:React.ReactNode}){
 const [ids,setIds]=useState<string[]>([]);const location=useLocation();
 useEffect(()=>{const announce=()=>window.dispatchEvent(new window.CustomEvent('slumbazen:selection-context',{detail:{pathname:location.pathname,ids}}));announce();window.addEventListener('slumbazen:context-request',announce);return()=>window.removeEventListener('slumbazen:context-request',announce)},[ids,location.pathname]);
 useEffect(()=>{try{const v=JSON.parse(sessionStorage.getItem('slumbazen-compare')||'[]');if(Array.isArray(v))setIds([...new Set(v.filter(id=>products.some(p=>p.id===id)))].slice(0,3) as string[])}catch{}},[]);
 function update(fn:(prev:string[])=>string[]){setIds(prev=>{const next=fn(prev);try{sessionStorage.setItem('slumbazen-compare',JSON.stringify(next))}catch{}return next})}
 return <Selection.Provider value={{ids,toggle:id=>update(prev=>prev.includes(id)?prev.filter(x=>x!==id):prev.length<3?[...prev,id]:prev),clear:()=>update(()=>[])}}>{children}</Selection.Provider>;
}
export function CompareButton({p,lang}:{p:Product,lang:string}){const {ids,toggle}=useContext(Selection);const w=shoppingCopy[lang];const selected=ids.includes(p.id);return <button type="button" className="compare-toggle" aria-label={`${selected?w.selected:w.compare} ${p.id}`} aria-pressed={selected} disabled={!selected&&ids.length===3} title={!selected&&ids.length===3?w.limit:undefined} onClick={()=>toggle(p.id)}><span aria-hidden="true">{selected?'✓':'＋'}</span>{selected?w.selected:w.compare}</button>}
export function ComparisonDock({lang}:{lang:string}){
 const {ids,toggle,clear}=useContext(Selection);const [open,setOpen]=useState(false);const dialog=useRef<HTMLDialogElement>(null);const trigger=useRef<HTMLButtonElement>(null);const w=shoppingCopy[lang];const c=copy[lang];const s=specWords[lang];const items=ids.map(id=>products.find(p=>p.id===id)!).filter(Boolean);
 useEffect(()=>{const el=dialog.current;if(open&&!el?.open)el?.showModal();if(!open&&el?.open)el.close()},[open]);
 useEffect(()=>{if(!ids.length)setOpen(false)},[ids.length]);
 function close(){setOpen(false);trigger.current?.focus()}
 const rows:[string,(p:Product)=>string][]=productSpecificationRows(products[0],lang).map(([label],index)=>[
  label,p=>productSpecificationRows(p,lang)[index][1]
 ]);
 return <>{items.length>0&&<div className="comparison-dock" role="region" aria-label={w.compareTitle}><span>{w.selected} <strong>{items.length}/3</strong></span><button ref={trigger} onClick={()=>setOpen(true)} aria-haspopup="dialog">{w.compare}</button><button className="secondary" onClick={clear}>{w.clear}</button><span className="dock-note">{w.sessionNote}</span></div>}<dialog className="comparison-dialog" ref={dialog} aria-labelledby="comparison-title" onCancel={close} onClose={close}><div className="comparison-heading"><h2 id="comparison-title">{w.compareTitle}</h2><button className="secondary" onClick={close}>{w.close} ×</button></div><p>{w.compareIntro}</p><div className="comparison-scroll" role="region" tabIndex={0} aria-label={w.compareTitle}><table role="table" data-items={items.length} style={{'--comparison-count':items.length} as React.CSSProperties}><thead><tr><th scope="col">{w.confirmed}</th>{items.map(p=><th scope="col" key={p.id}><Link to={`/${lang}/product/${p.id.toLowerCase()}/`} onClick={close}>{p.productType[lang as 'en']}<small dir="ltr">{p.id}</small></Link><button className="secondary" onClick={()=>toggle(p.id)} aria-label={`${w.remove} ${p.id}`}>{w.remove}</button></th>)}</tr></thead><tbody>{rows.map(([label,value])=><tr key={label}><th scope="row">{label}</th>{items.map(p=><td key={p.id} data-product={p.id}>{value(p)}</td>)}</tr>)}</tbody></table></div><p className="small">{w.matchNote}</p><Link className="button" onClick={close} to={`/${lang}/hotels/?items=${encodeURIComponent(ids.join(','))}#enquiry`}>{w.quoteSelected}</Link><p className="small">{w.sessionNote}</p></dialog></>;
}

export type FitCriteria={width:string,depth:string,length?:string,fabric:string,pattern:string};
export function findBedding(criteria:FitCriteria){
 const validMeasurement=(value:string|undefined,max:number)=>!value||(Number.isFinite(Number(value))&&Number(value)>=1&&Number(value)<=max);
 if(!validMeasurement(criteria.depth,100)||!validMeasurement(criteria.length,400))return [];
 return products.filter(p=>{
  if(p.productType.key!=='fittedSheet')return false;
  const f=productFacts(p);
  return (!criteria.width||f.nominal===Number(criteria.width))&&(!criteria.depth||(f.fit!==undefined&&f.fit*2.54>=Number(criteria.depth)))&&(!criteria.fabric||p.fabricType.key===criteria.fabric)&&(!criteria.pattern||p.pattern.key===criteria.pattern);
 });
}
export function BeddingFinder({lang}:{lang:string}){
 const w=shoppingCopy[lang];const c=copy[lang];const initial:FitCriteria={width:'',depth:'',length:'',fabric:'',pattern:''};const [search,setSearch]=useSearchParams();const queryKey=search.toString();const [draft,setDraft]=useState<FitCriteria>(initial);const [submitted,setSubmitted]=useState<FitCriteria|null>(null);const [more,setMore]=useState(false);const result=useRef<HTMLDivElement>(null);
 const options=products.filter(p=>p.productType.key==='fittedSheet');const families=[...new Map(options.map(p=>[p.fabricType.key,p.fabricType])).values()];const patterns=[...new Map(options.map(p=>[p.pattern.key,p.pattern])).values()];const matches=submitted?findBedding(submitted):[];
 useEffect(()=>{
  const params=new URLSearchParams(queryKey);
  const criteria:FitCriteria={width:params.get('width')||'',depth:params.get('depth')||'',length:params.get('length')||'',fabric:params.get('fabric')||'',pattern:params.get('pattern')||''};
  setDraft(criteria);setSubmitted(params.get('fit')==='1'?criteria:null);setMore(false);
 },[queryKey]);
 const update=(k:keyof FitCriteria,v:string)=>{setDraft({...draft,[k]:v});setSubmitted(null);setMore(false)};
 function submit(){
  const params=new URLSearchParams(search);params.set('fit','1');
  for(const key of Object.keys(initial) as (keyof FitCriteria)[]){const value=draft[key];if(value)params.set(key,value);else params.delete(key);}
  setSearch(params);setSubmitted({...draft});setMore(false);
 }
 function reset(){
  const params=new URLSearchParams(search);params.delete('fit');
  for(const key of Object.keys(initial))params.delete(key);
  setSearch(params);setDraft(initial);setSubmitted(null);setMore(false);
 }
 const enquiryDimensions=[draft.width&&w.width+': '+nominalMattressWidthLabel(Number(draft.width),lang),draft.length&&w.finderLength+': '+draft.length,draft.depth&&w.depth+': '+draft.depth].filter(Boolean).join('; ');
 const productQuery='?dimensions='+encodeURIComponent(enquiryDimensions);

 useEffect(()=>{if(submitted)result.current?.focus()},[submitted]);
 return <><div className="finder-intro"><div><p className="eyebrow">SlumbaZEN / {w.confirmed}</p><p className="lead">{w.finderIntro}</p><p>{w.fitNote}</p><Link to={`/${lang}/sizes/`}>{c.titles[9]} →</Link></div><figure><img src="/assets/editorial/selection-details.webp" srcSet="/assets/editorial/selection-details-640.webp 640w, /assets/editorial/selection-details.webp 1200w" sizes="(max-width:767px) 100vw, 40vw" alt={w.finderAlt} width={1200} height={900} loading="eager"/><figcaption>{c.illustration}</figcaption></figure></div><section className="panel bedding-finder" id="finder-options"><h2>{w.finder}</h2><form onSubmit={e=>{e.preventDefault();submit()}}><div className="finder-fields"><label>{w.width}<select value={draft.width} onChange={e=>update('width',e.target.value)}><option value="">{w.any}</option>{[42,60,72].map(n=><option key={n} value={n}>{nominalMattressWidthLabel(n,lang)}</option>)}</select></label><label>{w.depth}<input type="number" step="0.1" min="1" max="100" value={draft.depth} onChange={e=>update('depth',e.target.value)}/></label><label>{w.finderLength}<input type="number" step="0.1" min="1" max="400" value={draft.length||''} onChange={e=>update('length',e.target.value)}/></label><label>{w.family}<select value={draft.fabric} onChange={e=>update('fabric',e.target.value)}><option value="">{w.any}</option>{families.map(f=><option key={f.key} value={f.key}>{f[lang as 'en']}</option>)}</select></label><label>{w.finish}<select value={draft.pattern} onChange={e=>update('pattern',e.target.value)}><option value="">{w.any}</option>{patterns.map(f=><option key={f.key} value={f.key}>{f[lang as 'en']}</option>)}</select></label></div><div className="actions"><button type="submit">{w.show} →</button><button type="button" className="secondary" onClick={reset}>{c.reset}</button></div></form></section>{submitted&&<div className="finder-results" ref={result} tabIndex={-1}><h2>{w.match} · {matches.length}</h2><p role="status">{matches.length?w.matchNote:w.noMatch}</p><p className="small">{w.finderLengthNote}</p><div className="product-grid">{matches.slice(0,more?matches.length:6).map(p=><article className="product-card" key={p.id}><Link to={`/${lang}/product/${p.id.toLowerCase()}/${productQuery}`}><img src={p.imageUrl?.replace('.webp','-400.webp')} width={400} height={238} loading="lazy" alt={`${photographyCopy[lang].short} · ${p.productType[lang as 'en']} · ${p.id}`}/><div className="card-body"><small className="photo-disclosure">{photographyCopy[lang].short}</small><small dir="ltr">{p.id}</small><h3>{p.fabricType[lang as 'en']} · {p.pattern[lang as 'en']}</h3><p>{productSizeLabel(p,lang)}</p>{p.threadCount>0&&<p>{threadCountLabel(p,lang)}</p>}<strong>{formatTHB(p.price,lang)}</strong>{submitted.width&&<p className="match-reason">✓ {w.widthMatch}</p>}{submitted.depth&&<p className="match-reason">✓ {w.depthMatch}</p>}<span className="text-link">{c.details} →</span></div></Link><CompareButton p={p} lang={lang}/></article>)}</div>{!more&&matches.length>6&&<button className="secondary" onClick={()=>setMore(true)}>{w.viewAll}</button>}{!matches.length&&<Link className="button" to={`/${lang}/contact/?dimensions=${encodeURIComponent(enquiryDimensions)}#enquiry`}>{w.prepare}</Link>}</div>}</>;
}
