import {localeDictionary} from './localeResources';
const names: Record<string,[string,string]> = {
  'Fitted Sheet':['Hoeslaken','Drap-housse'],
  'Flat Sheet':['Laken','Drap plat'],
  'Duvet Cover':['Dekbedovertrek','Housse de couette'],
  'Pillow Case':['Kussensloop','Taie d’oreiller'],
  'Bolster Case':['Rolkussensloop','Taie de traversin'],
  'Bedding Set':['Beddengoedset','Parure de lit'],
  Towel:['Handdoek','Serviette'],
  'Soft-Tex':['Soft-Tex','Soft-Tex'],
  Cotton:['Katoen','Coton'],
  'Cotton towel':['Katoenen handdoek','Serviette en coton'],
  'CVC blend':['CVC-mengweefsel','Mélange CVC'],
  Plain:['Effen','Uni'],
  Striped:['Gestreept','Rayé'],
  White:['Wit','Blanc'],
  'Standard Pillowcase':['Standaard kussensloop','Taie d’oreiller standard'],
  '3.5 ft (10" depth)':['3,5 ft (106,7 cm breed; 25,4 cm dikte)','3,5 ft (largeur 106,7 cm ; épaisseur 25,4 cm)'],
  '5 ft (10" depth)':['5 ft (152,4 cm breed; 25,4 cm dikte)','5 ft (largeur 152,4 cm ; épaisseur 25,4 cm)'],
  '6 ft (12" depth)':['6 ft (182,9 cm breed; 30,5 cm dikte)','6 ft (largeur 182,9 cm ; épaisseur 30,5 cm)'],
};
const asianNames:Record<string,[string,string]>={
 'Fitted Sheet':['ຜ້າປູບ່ອນນອນຮັດມຸມ','Ga bọc đệm'],
 'Flat Sheet':['ຜ້າປູບ່ອນນອນແບບຮາບ','Ga phẳng'],
 'Duvet Cover':['ປອກຜ້ານວມ','Vỏ chăn'],
 'Pillow Case':['ປອກໝອນ','Vỏ gối'],
 'Bolster Case':['ປອກໝອນຂ້າງ','Vỏ gối ôm'],
 'Bedding Set':['ຊຸດເຄື່ອງນອນ','Bộ chăn ga'],
 Towel:['ຜ້າຂົນໜູ','Khăn'],
 'Soft-Tex':['Soft-Tex','Soft-Tex'],
 Cotton:['ຝ້າຍ','Cotton'],
 'Cotton towel':['ຜ້າຂົນໜູຝ້າຍ','Khăn cotton'],
 'CVC blend':['ຜ້າປະສົມ CVC','Vải pha CVC'],
 Plain:['ຜ້າລຽບ','Trơn'],Striped:['ຜ້າລາຍລິ້ວ','Kẻ sọc'],White:['ສີຂາວ','Trắng'],
 'Standard Pillowcase':['ປອກໝອນຂະໜາດມາດຕະຖານ','Vỏ gối cỡ tiêu chuẩn'],
 '3.5 ft (10" depth)':['3.5 ຟຸດ (ຄວາມໜາ 10 ນິ້ວ)','3,5 ft (đệm dày 10 inch)'],
 '5 ft (10" depth)':['5 ຟຸດ (ຄວາມໜາ 10 ນິ້ວ)','5 ft (đệm dày 10 inch)'],
 '6 ft (12" depth)':['6 ຟຸດ (ຄວາມໜາ 12 ນິ້ວ)','6 ft (đệm dày 12 inch)']
};
export function localizedProductLabels<T extends {en:string}>(value:T):T & {nl:string,fr:string,lo:string,vi:string} & Record<'de'|'ja'|'ko'|'id'|'ms'|'es'|'zh-hant',string> {
  const known = names[value.en];
  const size = value.en.replace(/for ([\d.]+) ft/g,'voor $1 ft').replace(/"/g,' inch');
  const frenchSize = value.en.replace(/for ([\d.]+) ft/g,'pour $1 ft').replace(/"/g,' pouces');
  const asian=asianNames[value.en];
  const laoSize=value.en.replace(/for ([\d.]+) ft/g,'ສຳລັບ $1 ຟຸດ').replace(/\"/g,' ນິ້ວ');
  const vietnameseSize=value.en.replace(/for ([\d.]+) ft/g,'cho đệm $1 ft').replace(/\"/g,' inch');
  const result:any={...value,lo:asian?.[0]||laoSize,vi:asian?.[1]||vietnameseSize,nl:known?.[0]||size,fr:known?.[1]||frenchSize};
  for(const lang of ["de", "ja", "ko", "id", "ms", "es", "zh-hant"])Object.defineProperty(result,lang,{enumerable:true,get:()=>{const site=localeDictionary(lang)._site;const units=site?.productUnits;return site?.productLabels?.[value.en]||value.en.replace(/for ([\d.]+) ft/g,(_match,n)=>lang==='ja'?`${n} ${units?.ft||"ft"}用`:lang==='ko'?`${n} ${units?.ft||"ft"}용`:`${units?.for||""} ${n} ${units?.ft||"ft"}`).replace(/"/g,' '+(units?.inch||'in'));}});
  return result;
}
