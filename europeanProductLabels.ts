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
export function europeanProductLabels<T extends {en:string}>(value:T):T & {nl:string,fr:string} {
  const known = names[value.en];
  const size = value.en.replace(/for ([\d.]+) ft/g,'voor $1 ft').replace(/"/g,' inch');
  const frenchSize = value.en.replace(/for ([\d.]+) ft/g,'pour $1 ft').replace(/"/g,' pouces');
  return {...value,nl:known?.[0]||size,fr:known?.[1]||frenchSize};
}
