import {products} from './products';
export const cataloguePageSize=9;
export const cataloguePageCount=Math.ceil(products.length/cataloguePageSize);
export const cataloguePagePaths=Array.from({length:cataloguePageCount-1},(_,i)=>`gallery/page/${i+2}`);
export const galleryPage=(path:string)=>path==='gallery'?1:cataloguePagePaths.includes(path)?Number(path.split('/')[2]):0;
export const galleryPath=(page:number)=>page===1?'gallery':`gallery/page/${page}`;
