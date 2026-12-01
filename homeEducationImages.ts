import {localeDictionary} from './localeResources';
export const homeEducationImages=['cotton-hotel-room','lyocell-hotel-room','fabric-options-hotel-room','linen-check-hotel-room'] as const;
export function homeEducationImage(index:number,lang:string){
 const name=homeEducationImages[index];
 const text=localeDictionary(lang).homePage.whyUs['item'+(index+1)].image as {title:string,alt:string,description:string};
 return {...text,src:'/assets/editorial/'+name+'.webp',srcSet:[640,1000,1600].map(width=>`/assets/editorial/${name}${width===1600?'':'-'+width}.webp ${width}w`).join(', ')};
}
