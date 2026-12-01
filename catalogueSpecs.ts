import {registerDictionaryLocales,localeDictionary} from './localeResources';
import {products,rawProductData} from './products';
import type {Product} from './data/galleryData';
import {copy} from './content';
export const formatTHB=(amount:number,lang:string)=>`฿${new Intl.NumberFormat(({th:'th-TH',en:'en-GB',zh:'zh-CN',ar:'ar',hi:'hi-IN',nl:'nl-NL',fr:'fr-FR',lo:'lo-LA',vi:'vi-VN',de:'de-DE',ja:'ja-JP',ko:'ko-KR',id:'id-ID',ms:'ms-MY',es:'es-ES','zh-hant':'zh-Hant'} as Record<string,string>)[lang]||'th-TH',{minimumFractionDigits:2,maximumFractionDigits:2}).format(amount)}`;
export const specWords:Record<string,Record<string,string>>={
th:{specs:'รายละเอียดสินค้า',recommendation:'คำแนะนำสำหรับรุ่นนี้',width:'กว้าง',length:'ยาว',nominal:'ความกว้างที่นอนตามขนาดเรียก',fit:'ความหนาที่นอนที่ระบุ',size:'ขนาดที่ระบุในแค็ตตาล็อก',thread:'จำนวนเส้นด้าย',threadPending:'สอบถามจำนวนเส้นด้ายต่อนิ้วและวิธีนับจากสเปกผู้ผลิตก่อนสั่งซื้อ',weight:'น้ำหนักที่ระบุ',weightPending:'ยืนยันก่อนสั่งซื้อว่าน้ำหนักนี้เป็นน้ำหนักต่อโหล 12 ผืนหรือหน่วยอื่น ไม่ใช่ค่า GSM',confirm:'สอบถามเพื่อยืนยัน',inch:'นิ้ว',cm:'ซม.',lb:'ปอนด์',care:'การดูแล',careText:'ใช้วิธีซัก อุณหภูมิ และการทำให้แห้งตามป้ายของสินค้ารุ่นนั้น ตรวจสอบข้อกำหนดก่อนนำเข้าสู่ระบบซักโรงแรม',contents:'รายการและจำนวนชิ้น',pack:'หน้านี้อธิบายประเภทสินค้า โปรดยืนยันจำนวนชิ้นต่อแพ็กและรายการทั้งหมดในใบเสนอราคา',questions:'คำถามก่อนเลือกสินค้า',qSize:'สินค้านี้มีขนาดเท่าไร?',qCount:'จำนวนเส้นด้ายหรือหน่วยน้ำหนักยืนยันแล้วหรือยัง?',qSet:'ราคานี้รวมอะไรและสั่งซื้ออย่างไร?',pillow:'ตรวจสอบรูปแบบปากปลอกและขนาดหมอนก่อนเลือก',bolster:'ตรวจสอบว่าขนาดเป็นการวัดผ้าแบนหรือรอบวง ไม่ควรถือเป็นเส้นผ่านศูนย์กลาง',related:'เปรียบเทียบสินค้าที่เกี่ยวข้อง',viewImage:'ดูภาพขยาย',close:'ปิดภาพ',guide:'ในหน้านี้',top:'กลับด้านบน',recent:'สินค้าที่ดูล่าสุด'},
en:{specs:'Product specifications',recommendation:'A note for this item',width:'Width',length:'Length',nominal:'Nominal mattress width',fit:'Specified mattress depth',size:'Listed catalogue dimensions',thread:'Thread count',threadPending:'Ask for the supplier’s count per inch and counting method before ordering.',weight:'Listed weight',weightPending:'Confirm whether this weight is per dozen (12 towels) or another unit before ordering. It is not GSM.',confirm:'Please confirm',inch:'in',cm:'cm',lb:'lb',care:'Care requirements',careText:'Follow the care label for the particular item’s wash process, temperature and drying method. Check compatibility before introducing it to a hotel laundry system.',contents:'Contents and sales quantity',pack:'This page describes a product type. Confirm the sales-pack quantity and every included piece in the quotation.',questions:'Questions before choosing',qSize:'What size is this item?',qCount:'Is the thread-count or towel-weight basis confirmed?',qSet:'What is included, and how do I order?',pillow:'Check the closure style and pillow measurements before selecting.',bolster:'Confirm whether measurements refer to flat fabric or circumference; do not treat them as a diameter.',related:'Compare related items',viewImage:'Enlarge photograph',close:'Close photograph',guide:'On this page',top:'Back to top',recent:'Recently viewed'},
zh:{specs:'产品规格',recommendation:'本款选购建议',width:'宽度',length:'长度',nominal:'床垫标称宽度',fit:'标示适配床垫厚度',size:'目录标示尺寸',thread:'纱线密度',threadPending:'订购前请向供应商确认每英寸纱线数及计数方法。',weight:'标示重量',weightPending:'订购前请确认重量是每打十二条还是其他计量单位；该数值不是 GSM。',confirm:'请询问确认',inch:'英寸',cm:'厘米',lb:'磅',care:'洗护要求',careText:'具体洗涤程序、温度和干燥方法以该产品洗护标签为准。投入酒店洗衣系统前先确认适用性。',contents:'包含内容与销售数量',pack:'本页说明产品类型。请在报价中确认每包装数量和全部包含内容。',questions:'选购前的问题',qSize:'这件产品的尺寸是多少？',qCount:'纱线密度或毛巾重量的计量方式是否已确认？',qSet:'包含哪些内容，如何订购？',pillow:'选择前请核对枕套开口方式与枕芯尺寸。',bolster:'请确认尺寸指平铺尺寸还是周长，不要直接视为直径。',related:'比较相关产品',viewImage:'放大照片',close:'关闭照片',guide:'本页内容',top:'返回顶部',recent:'最近浏览'},
ar:{specs:'مواصفات المنتج',recommendation:'نصيحة خاصة بهذا الصنف',width:'العرض',length:'الطول',nominal:'العرض الاسمي للمرتبة',fit:'عمق المرتبة المحدد',size:'المقاسات المدرجة في الكتالوج',thread:'عدد الخيوط',threadPending:'اطلب من المورّد تأكيد عدد الخيوط لكل بوصة وطريقة العد قبل الطلب.',weight:'الوزن المدرج',weightPending:'أكد قبل الطلب ما إذا كان الوزن لكل دزينة من 12 منشفة أو لوحدة أخرى؛ فهو ليس وزن المتر المربع GSM.',confirm:'يرجى التأكيد',inch:'بوصة',cm:'سم',lb:'رطل',care:'متطلبات العناية',careText:'اتبع بطاقة الصنف بشأن برنامج الغسيل والحرارة والتجفيف، وتحقق من ملاءمته قبل إدخاله إلى نظام غسيل الفندق.',contents:'المحتويات وكمية البيع',pack:'تصف هذه الصفحة نوع المنتج. أكد عدد القطع في العبوة وكل المحتويات في عرض السعر.',questions:'أسئلة قبل الاختيار',qSize:'ما مقاس هذا الصنف؟',qCount:'هل أساس عدد الخيوط أو وزن المناشف مؤكد؟',qSet:'ما المحتويات وكيف أطلب؟',pillow:'تحقق من نوع الإغلاق ومقاسات الوسادة قبل الاختيار.',bolster:'أكد إن كانت المقاسات للنسيج المفرود أم للمحيط، ولا تعتبرها قطراً.',related:'قارن أصنافاً ذات صلة',viewImage:'تكبير الصورة',close:'إغلاق الصورة',guide:'في هذه الصفحة',top:'العودة إلى الأعلى',recent:'شوهدت مؤخراً'},
hi:{specs:'उत्पाद की विशेषताएँ',recommendation:'इस वस्तु के लिए सुझाव',width:'चौड़ाई',length:'लंबाई',nominal:'गद्दे की नाममात्र चौड़ाई',fit:'दर्शाई गई गद्दे की गहराई',size:'कैटलॉग में दर्ज माप',thread:'थ्रेड काउंट',threadPending:'ऑर्डर से पहले आपूर्तिकर्ता से प्रति इंच धागों की संख्या और गिनती की विधि की पुष्टि करें।',weight:'दर्ज वजन',weightPending:'ऑर्डर से पहले पुष्टि करें कि वजन बारह तौलियों की दर्जन इकाई के लिए है या किसी और इकाई के लिए। यह GSM नहीं है।',confirm:'कृपया पुष्टि करें',inch:'इंच',cm:'सेमी',lb:'पाउंड',care:'देखभाल की ज़रूरतें',careText:'संबंधित वस्तु के लेबल के अनुसार धुलाई, तापमान और सुखाने का तरीका अपनाएँ। होटल की धुलाई व्यवस्था में इस्तेमाल से पहले अनुकूलता जाँचें।',contents:'शामिल वस्तुएँ और बिक्री की मात्रा',pack:'यह पृष्ठ उत्पाद के प्रकार का विवरण देता है। कोटेशन में पैक की मात्रा और सभी शामिल वस्तुओं की पुष्टि करें।',questions:'चुनने से पहले सवाल',qSize:'इस वस्तु का आकार क्या है?',qCount:'क्या थ्रेड काउंट या तौलिये के वजन का आधार पुष्ट है?',qSet:'क्या शामिल है और ऑर्डर कैसे करें?',pillow:'चुनने से पहले तकिये का माप और कवर बंद होने का तरीका जाँचें।',bolster:'पुष्टि करें कि माप सपाट कपड़े का है या परिधि का; इसे व्यास न मानें।',related:'संबंधित वस्तुओं की तुलना',viewImage:'तस्वीर बड़ी करें',close:'तस्वीर बंद करें',guide:'इस पृष्ठ पर',top:'ऊपर जाएँ',recent:'हाल में देखे गए'}
};
export function threadCountLabel(p:Product,lang:string){const units:Record<string,string>={th:'เส้นด้ายต่อตารางนิ้ว',en:'threads per square inch',zh:'根纱线／平方英寸',ar:'خيط لكل بوصة مربعة',hi:'धागे प्रति वर्ग इंच',nl:'draden per vierkante inch',fr:'fils par pouce carré',lo:'ເສັ້ນດ້າຍຕໍ່ຕາລາງນິ້ວ',vi:'sợi/inch vuông',de:'Fäden pro Quadratzoll',ja:'本／平方インチ',ko:'올/제곱인치',id:'benang per inci persegi',ms:'benang setiap inci persegi',es:'hilos por pulgada cuadrada','zh-hant':'根紗線／平方英吋'};return p.threadCount?`${new Intl.NumberFormat(lang).format(p.threadCount)} ${units[lang]}`:specWords[lang].confirm;}
function productRecommendation(p:Product,lang:string,size:string,index:number,f:ReturnType<typeof productFacts>){
 const tips:Record<string,Record<string,string>>={
  fittedSheet:{th:`เริ่มจากวัดกว้าง ยาว และความหนาที่นอนรวมท็อปเปอร์ แล้วเทียบกับความหนาที่นอน ${f.fit} นิ้วที่ระบุสำหรับผ้าปูรุ่นนี้`,en:`Measure mattress width, length and topper depth, then check whether this ${f.fit}-inch pocket will fit`,zh:`先测量床垫宽度、长度及垫层厚度，再确认本款 ${f.fit} 英寸深度是否合适`,ar:`قِس عرض المرتبة وطولها وسمك الطبقة العلوية ثم تحقق من ملاءمة عمق هذا الصنف ${f.fit} بوصة`,hi:`गद्दे की चौड़ाई, लंबाई और टॉपर सहित गहराई मापें; फिर इस वस्तु की ${f.fit}-इंच गहराई से मिलान जाँचें`},
  flatSheet:{th:`เปรียบเทียบขนาดผ้า ${size} กับที่นอน และเผื่อส่วนที่จะสอดเก็บไว้ใต้ที่นอน`,en:`Compare the ${size} cut dimensions with your mattress and allow enough fabric for tucking`,zh:`将 ${size} 平铺尺寸与床垫比较，并预留塞入床垫下方的布料`,ar:`قارن المقاس المسطح ${size} بالمرتبة واترك مساحة كافية لإدخال القماش تحتها`,hi:`${size} के कटे कपड़े के माप को गद्दे से मिलाएँ और नीचे दबाने के लिए पर्याप्त कपड़ा रखें`},
  duvetCover:{th:`วัดไส้ผ้านวมที่ใช้จริงแล้วเทียบกับปลอก ${size} และยืนยันรูปแบบช่องเปิดก่อนสั่ง`,en:`Measure your duvet insert against this ${size} cover and confirm the opening before ordering`,zh:`测量现用被芯并与 ${size} 被套对照，订购前确认开口方式`,ar:`قِس حشوة اللحاف وقارنها بهذا الغطاء ${size} وتأكد من فتحة الإغلاق قبل الطلب`,hi:`अपने डुवेट इनसर्ट को ${size} कवर से मिलाएँ और ऑर्डर से पहले खुलने का तरीका पूछें`},
  towel:{th:`เทียบขนาดเมื่อคลี่ผ้า ${size} กับการใช้งาน แล้วถามว่าน้ำหนัก ${f.weight} ปอนด์คิดต่อโหลหรือหน่วยใด`,en:`Match the ${size} unfolded size to its use, and confirm the ${f.weight}-lb weight basis`,zh:`按用途核对展开尺寸 ${size}，并确认 ${f.weight} 磅重量的计量基准`,ar:`طابق المقاس عند الفرد ${size} مع الاستخدام وأكد أساس الوزن ${f.weight} رطلاً`,hi:`उपयोग के अनुसार खुले माप ${size} मिलाएँ और ${f.weight} पाउंड वजन का आधार पूछें`}
 };
 const fallback:Record<string,string>=p.productType.key==='bolsterCase'?{th:`ยืนยันว่าขนาด ${size} หมายถึงผ้าวัดตอนวางราบหรือรอบวง ก่อนเทียบกับไส้หมอนข้าง`,en:`Confirm whether ${size} refers to flat fabric or circumference before matching a bolster insert`,zh:`确认 ${size} 指平铺布料还是周长，再与长枕芯尺寸比较`,ar:`تأكد مما إذا كان ${size} يقيس القماش مفروداً أم محيطاً قبل مطابقته مع الحشوة`,hi:`बोल्स्टर इनसर्ट से मिलाने से पहले पुष्टि करें कि ${size} सपाट कपड़े का माप है या परिधि`}:{th:`เทียบขนาดปลอกหมอน ${size} กับไส้หมอนจริง และยืนยันรูปแบบช่องเปิดก่อนเลือก`,en:`Compare the ${size} pillowcase dimensions with your insert and confirm its opening`,zh:`将 ${size} 枕套尺寸与实际枕芯比较，并确认开口方式`,ar:`قارن مقاس غطاء الوسادة ${size} بالحشوة الفعلية وأكد طريقة الفتح`,hi:`${size} तकिये के कवर को असली इनसर्ट से मिलाएँ और खुलने का तरीका पूछें`};
 const checks:Record<string,string[]>={
  th:['เมื่อต้องการเทียบผ้า ให้ยึดวัสดุตามรายการของรุ่นนี้','หากเลือกจากลาย ให้ตรวจว่าต้องการลายริ้วหรือลายพื้น','เมื่อเทียบจำนวนเส้นด้าย ให้ใช้หน่วยและวิธีนับเดียวกัน','แจ้งจำนวนและปลายทางเมื่อขอราคา','ให้ใบเสนอราคายืนยันรายละเอียดและจำนวนชิ้นต่อแพ็ก'],
  en:['Use the listed material when comparing fabric options','Choose the striped or plain finish that suits your intended look','Compare thread counts only when the unit and counting method match','Include your quantity and delivery destination in a quote request','Ask the quotation to confirm product details and pack quantity'],
  zh:['比较面料时请以本款目录所列材质为准','按需要选择条纹或素色外观','只有单位与计数方法一致时才比较纱线密度','询价时提供数量和送达地点','请在报价中确认商品信息和包装数量'],
  ar:['اعتمد فئة المادة المدرجة لهذا الصنف عند مقارنة الأقمشة','اختر المظهر المخطط أو السادة وفق ما تفضله','لا تقارن عدد الخيوط إلا عند تطابق الوحدة وطريقة العد','أدرج الكمية ومكان التسليم في طلب السعر','اطلب تثبيت تفاصيل المنتج وكمية العبوة في عرض السعر'],
  hi:['कपड़ों की तुलना में इस वस्तु की सूचीबद्ध सामग्री देखें','अपनी पसंद के अनुसार धारीदार या सादा रूप चुनें','धागों की संख्या तभी तुलना करें जब इकाई और गिनती की विधि समान हों','मूल्य प्रस्ताव में मात्रा और गंतव्य बताएँ','कोटेशन में उत्पाद विवरण और पैक की मात्रा पुष्ट कराएँ']
 };
 const materials:Record<string,string>={th:p.fabricType.th,en:p.fabricType.en,zh:p.fabricType.zh,ar:p.fabricType.ar,hi:p.fabricType.hi};
 const patterns:Record<string,string>={th:p.pattern.th,en:p.pattern.en,zh:p.pattern.zh,ar:p.pattern.ar,hi:p.pattern.hi};
 const tc=p.threadCount?` · ${threadCountLabel(p,lang)}`:'';
 const facts=lang==='th'?`${materials[lang]} ${patterns[lang]}${tc}`:lang==='zh'?`${materials[lang]}、${patterns[lang]}${tc}`:`${materials[lang]} · ${patterns[lang]}${tc}`;
 const lead:Record<string,string>={th:'ข้อมูลตามรายการ',en:'Listed details',zh:'目录信息',ar:'المعلومات المدرجة',hi:'सूची विवरण'};
 const reference:Record<string,string>={th:`เมื่อติดต่อโปรดแจ้งรหัส ${p.id}`,en:`Quote SKU ${p.id} when contacting us`,zh:`联系询价时请注明货号 ${p.id}`,ar:`اذكر رمز الصنف ${p.id} عند التواصل`,hi:`संपर्क करते समय SKU ${p.id} बताएँ`};
 const connector:Record<string,string>={th:' · ',en:' — ',zh:'；',ar:'؛ ',hi:'। '};
 const separator=lang==='th'?' ':'. ';
 const tip=tips[p.productType.key]?.[lang]||fallback[lang];
 const check=checks[lang][index%5];
 const listing=lang==='th'?`${lead[lang]} ${facts}`:lang==='zh'?`${lead[lang]}：${facts}`:`${lead[lang]}: ${facts}`;
 const tail=lang==='th'?` · ${reference[lang]}`:lang==='zh'?`。${reference[lang]}。`:lang==='ar'?`؛ ${reference[lang]}.`:lang==='hi'?`। ${reference[lang]}।`:`. ${reference[lang]}.`;
 return `${tip}${connector[lang]}${check}${separator}${listing}${tail}`;
}
// Original catalogue counts; square-inch reporting basis confirmed by owner on 2026-10-26.
export function productFacts(p:Product){
 const raw=rawProductData.find(r=>r.code===p.id)!;const fitted=p.productType.key==='fittedSheet';
 const pair=raw.size.replace(/[″“”]/g,'"').match(/(\d+(?:\.\d+)?)\s*"?\s*[x×]\s*(\d+(?:\.\d+)?)\s*"/i);
 const dimensionText=raw.size.replace(/[″“”]/g,'"').match(/^\d+(?:\.\d+)?\s*"(?:\s*[x×]\s*\d+(?:\.\d+)?\s*")+/i)?.[0];
 const dimensions=dimensionText?.match(/\d+(?:\.\d+)?/g)?.map(Number);
 const fit=fitted?Number(raw.size.match(/x\s*(\d+)/i)?.[1]):undefined;
 const nominal=fitted?Number(raw.size.match(/[\d.]+/)?.[0])*12:undefined;
 const listed=pair?[Number(pair[1]),Number(pair[2])]:undefined;
 const weight=p.productType.key==='towel'?Number(raw.spec.match(/[\d.]+/)?.[0]):undefined;
 return {raw,fitted,nominal,fit,listed,dimensions,weight,width:listed&&p.productType.key!=='bolsterCase'?listed[0]:undefined,length:listed&&p.productType.key!=='bolsterCase'?listed[1]:undefined};
}
export function measure(value:number,lang:string){const w=specWords[lang]||specWords.en;const fmt=new Intl.NumberFormat(lang,{maximumFractionDigits:1});return `${fmt.format(value)} ${w.inch} · ${fmt.format(value*2.54)} ${w.cm}`;}
// Thai local width labels are display-only; actual fit uses the same catalogue measurements.
export function nominalMattressWidthLabel(value:number,lang:string){const dimensions=measure(value,lang);return lang==='th'&&[42,60,72].includes(value)?`${value/12} ฟุต (${dimensions})`:dimensions;}
export function productSizeLabel(p:Product,lang:string){const f=productFacts(p);return f.dimensions?f.dimensions.map(n=>new Intl.NumberFormat(lang).format(n)).join(' × ')+' '+specWords[lang].inch:p.size[lang as 'en'];}
export function productDescription(p:Product,lang:string){
 const c=copy[lang]||copy.en;const w=specWords[lang]||specWords.en;const f=productFacts(p);const size=productSizeLabel(p,lang);const index=products.findIndex(x=>x.id===p.id);
 const templates=localeDictionary(lang)._site?.productTemplates;
 if(templates){
  const values:Record<string,string>={type:p.productType[lang as 'en'],size,pattern:p.pattern[lang as 'en'],material:p.fabricType[lang as 'en'],sku:p.id};
  const fill=(text:string)=>text.replace(/\{\{(\w+)\}\}/g,(_match,key)=>values[key]||'');
  const count=p.threadCount?' '+threadCountLabel(p,lang)+'.':'';
  return {description:fill(templates.description)+count,meta:fill(templates.meta)+count,selection:(templates.tips[p.productType.key]||w.pillow)+' '+fill(templates.reference),facts:[values.type,values.material,values.pattern,size,p.threadCount?threadCountLabel(p,lang):''].filter(Boolean).join(' · ')};
 }
 if(lang==='lo'||lang==='vi'){
  const type=p.productType[lang],material=p.fabricType[lang],pattern=p.pattern[lang];
  const tips=lang==='lo'?{
   fittedSheet:'ວັດຄວາມກວ້າງ ຍາວ ແລະ ໜາລວມທັອບເປີ ແລ້ວຢືນຢັນຄວາມພໍດີ.',
   flatSheet:'ທຽບຂະໜາດຜ້າກັບເສື່ອນອນ ແລະ ເຜື່ອຊາຍສຳລັບສອດໃຕ້ເສື່ອນອນ.',
   duvetCover:'ທຽບຂະໜາດໄສ້ຜ້ານວມ ແລະ ສອບຖາມແບບປາກປອກ. ບໍ່ລວມໄສ້ຜ້ານວມ.',
   pillowCase:'ກວດຂະໜາດໝອນ ແລະ ຢືນຢັນວ່າຂະໜາດທີສາມໃນແຄັດຕາລັອກລະບຸສ່ວນໃດ.',
   bolsterCase:'ຢືນຢັນວ່າເປັນຂະໜາດວາງຮາບ ຫຼື ຮອບວົງ. ບໍ່ຄວນຖືເປັນເສັ້ນຜ່າສູນກາງ.',
   towel:'ຢືນຢັນນ້ຳໜັກຕໍ່ໂຫຼ ແລະ ໜ່ວຍຂາຍ. ປອນຕໍ່ໂຫຼບໍ່ແມ່ນ GSM.'
  }:{
   fittedSheet:'Đo chiều rộng, dài và tổng độ dày đệm gồm topper, rồi yêu cầu xác nhận độ vừa vặn.',
   flatSheet:'Đối chiếu kích thước với đệm, chừa phần vải để giắt dưới đệm.',
   duvetCover:'Đối chiếu với ruột chăn và hỏi kiểu đóng vỏ. Không bao gồm ruột chăn.',
   pillowCase:'Kiểm tra kích thước ruột gối và hỏi số đo thứ ba trong danh mục mô tả phần nào.',
   bolsterCase:'Xác nhận số đo trải phẳng hay chu vi. Không coi đó là đường kính.',
   towel:'Xác nhận trọng lượng mỗi tá và đơn vị bán. Lb mỗi tá không phải GSM.'
  };
  const facts=[type,material,pattern,size,p.threadCount?threadCountLabel(p,lang):''].filter(Boolean).join(' · ');
  const description=lang==='lo'?`${type} ຂະໜາດ ${size}, ${pattern}, ກຸ່ມ ${material}. ລະຫັດ ${p.id}.`:`${type} ${size}, ${pattern.toLowerCase()}, thuộc nhóm ${material}. Mã ${p.id}.`;
  const selection=(tips[p.productType.key as keyof typeof tips]||w.pillow)+' '+(lang==='lo'?`ກະລຸນາລະບຸ ${p.id} ເມື່ອສອບຖາມ.`:`Ghi mã ${p.id} khi gửi yêu cầu.`);
  return {description:description+(p.threadCount?' '+threadCountLabel(p,lang)+'.':''),selection,facts,meta:lang==='lo'
    ? `${type} ${size} · ${material} · ${pattern}. ${p.threadCount?threadCountLabel(p,lang)+'. ':''}ເບິ່ງສະເປັກ ແລະ ຂໍລາຄາສຳລັບ ${p.id}.`
    : `${type} ${size} · ${material} · ${pattern.toLowerCase()}. ${p.threadCount?threadCountLabel(p,lang)+'. ':''}Xem thông số và nhận báo giá cho ${p.id}.`};
 }
 if(lang==='nl'||lang==='fr'){
  const type=p.productType[lang], material=p.fabricType[lang], pattern=p.pattern[lang];
  const facts=[type,material,pattern,size,p.threadCount?threadCountLabel(p,lang):''].filter(Boolean).join(' · ');
  const tips=lang==='nl'?{
   fittedSheet:'Meet de breedte, lengte en totale dikte van uw matras, inclusief topper. Laat de uiteindelijke pasvorm bevestigen.',
   flatSheet:'Vergelijk de lakenmaten met uw matras en houd rekening met instopruimte.',
   duvetCover:'Vergelijk met de maten van uw dekbed en vraag naar de sluiting. Het dekbed zelf is niet inbegrepen.',
   pillowCase:'Controleer uw kussenmaten en vraag wat de derde catalogusmaat beschrijft.',
   bolsterCase:'Bevestig of de opgegeven maat plat gemeten is of een omtrek aangeeft. Ga niet uit van een diameter.',
   towel:'Bevestig het gewicht per dozijn en de verkoopeenheid. Lb per dozijn is geen GSM.'
  }:{
   fittedSheet:'Mesurez largeur, longueur et épaisseur totale du matelas, surmatelas compris. Faites confirmer la compatibilité.',
   flatSheet:'Comparez les dimensions du drap avec le matelas et prévoyez une marge pour border le lit.',
   duvetCover:'Vérifiez les dimensions de votre couette et la fermeture. Le garnissage n’est pas inclus.',
   pillowCase:'Vérifiez les dimensions de votre oreiller et faites préciser la troisième mesure du catalogue.',
   bolsterCase:'Confirmez si les dimensions sont mesurées à plat ou correspondent à une circonférence. Ne les prenez pas pour un diamètre.',
   towel:'Confirmez le poids par douzaine et l’unité de vente. Les lb par douzaine ne sont pas un grammage en g/m².'
  };
  const description=lang==='nl'
   ? `${type} ${size}, ${pattern.toLowerCase()}, uit de materiaalgroep ${material}. Artikelcode ${p.id}.`
   : `${type} ${size}, aspect ${pattern.toLowerCase()}, dans la gamme ${material}. Référence ${p.id}.`;
  const selection=(tips[p.productType.key as keyof typeof tips]||w.pillow)+' '+(lang==='nl'?`Vermeld ${p.id} bij uw aanvraag.`:`Indiquez la référence ${p.id} dans votre demande.`);
  return {description:description+(p.threadCount?' '+threadCountLabel(p,lang)+'.':''),selection,facts,meta:lang==='nl'
   ? `${type} ${size} · ${material} · ${pattern.toLowerCase()}. ${p.threadCount?threadCountLabel(p,lang)+'. ':''}Bekijk de specificaties en vraag een offerte voor ${p.id}.`
   : `${type} ${size} · ${material} · ${pattern.toLowerCase()}. ${p.threadCount?threadCountLabel(p,lang)+'. ':''}Caractéristiques et devis pour ${p.id}.`};
 }

 const facts=`${p.productType[lang as 'en']} · ${p.fabricType[lang as 'en']} · ${p.pattern[lang as 'en']} · ${size}${p.threadCount?' · '+threadCountLabel(p,lang):''}`;
 const introductions:Record<string,string[]>={
 th:[`รุ่น ${p.id} เป็น${p.productType.th}ในกลุ่ม${p.fabricType.th} ${p.pattern.th} ขนาด ${size}`,`สำหรับรุ่น ${p.id} จุดเริ่มต้นในการเลือกคือ${p.productType.th} ${p.pattern.th} กลุ่ม${p.fabricType.th} และขนาด ${size}`,`หากกำลังเปรียบเทียบ${p.productType.th} รุ่น ${p.id} ระบุกลุ่ม${p.fabricType.th} ${p.pattern.th} และขนาด ${size}`,`ตรวจสอบรุ่น ${p.id} จากรายละเอียด${p.productType.th} ${p.fabricType.th} ${p.pattern.th} ขนาด ${size}`],
 en:[`${p.id} is a ${p.productType.en.toLowerCase()} in the ${p.fabricType.en} family, with a ${p.pattern.en.toLowerCase()} finish and a listed size of ${size}.`,`For ${p.id}, begin with its ${size} size, ${p.pattern.en.toLowerCase()} finish and ${p.fabricType.en} family when comparing ${p.productType.en.toLowerCase()} options.`,`Comparing ${p.productType.en.toLowerCase()} options? ${p.id} brings together the ${p.fabricType.en} family, ${p.pattern.en.toLowerCase()} styling and the ${size} size listing.`,`Use reference ${p.id} to discuss this ${size} ${p.productType.en.toLowerCase()}, listed in the ${p.fabricType.en} family with a ${p.pattern.en.toLowerCase()} finish.`],
 zh:[`${p.id} 为${p.fabricType.zh}类别的${p.productType.zh}，采用${p.pattern.zh}外观，目录尺寸为${size}。`,`比较${p.productType.zh}时，可从 ${p.id} 的${size}尺寸、${p.fabricType.zh}类别与${p.pattern.zh}外观开始。`,`如需${p.pattern.zh}外观的${p.productType.zh}，${p.id} 标示为${p.fabricType.zh}类别，尺寸${size}。`,`请使用编号 ${p.id} 询问这款${size}的${p.productType.zh}；其类别为${p.fabricType.zh}，外观为${p.pattern.zh}。`],
 ar:[`الصنف ${p.id} هو ${p.productType.ar} من فئة ${p.fabricType.ar} بتصميم ${p.pattern.ar} ومقاس مدرج ${size}.`,`عند مقارنة ${p.productType.ar}، ابدأ بمقاس ${size} وفئة ${p.fabricType.ar} وتصميم ${p.pattern.ar} للصنف ${p.id}.`,`للمقارنة بين خيارات ${p.productType.ar}، يجمع المرجع ${p.id} فئة ${p.fabricType.ar} وتصميم ${p.pattern.ar} والمقاس ${size}.`,`استخدم المرجع ${p.id} للاستفسار عن ${p.productType.ar} بمقاس ${size}، من فئة ${p.fabricType.ar} وتصميم ${p.pattern.ar}.`],
 hi:[`${p.id}, ${p.fabricType.hi} श्रेणी का ${p.productType.hi} है। इसका स्वरूप ${p.pattern.hi} और दर्ज आकार ${size} है।`,`${p.productType.hi} की तुलना करते समय ${p.id} के ${size} आकार, ${p.fabricType.hi} श्रेणी और ${p.pattern.hi} स्वरूप से शुरुआत करें।`,`${p.id} में ${p.fabricType.hi} श्रेणी, ${p.pattern.hi} स्वरूप और ${size} का दर्ज आकार साथ मिलता है।`,`${size} के इस ${p.productType.hi} के बारे में पूछने के लिए ${p.id} संदर्भ दें। इसकी श्रेणी ${p.fabricType.hi} और स्वरूप ${p.pattern.hi} है।`]
 };
 const description=(lang==='th'?`${p.productType.th}${p.pattern.th} กลุ่ม${p.fabricType.th} ขนาดที่ระบุ ${size} รหัส ${p.id}`:introductions[lang][index%4])+(p.threadCount?` ${w.thread}: ${threadCountLabel(p,lang)}.`:'');const selection=productRecommendation(p,lang,size,index,f);
 const lead:Record<string,string>={th:`${p.productType.th} ${size} รุ่น ${p.id}`,en:`${p.productType.en} ${size} · ${p.id}`,zh:`${p.productType.zh} ${size} · ${p.id}`,ar:`${p.productType.ar} ${size} · ${p.id}`,hi:`${p.productType.hi} ${size} · ${p.id}`};
 const ending:Record<string,string>={th:p.productType.key==='towel'?'ตรวจสอบหน่วยน้ำหนักก่อนสอบถาม':p.productType.key==='fittedSheet'?'ตรวจความลึกที่นอนก่อนเลือก':'ดูขนาดและสอบถามรายละเอียด',en:p.productType.key==='towel'?'Confirm weight basis before enquiry':p.productType.key==='fittedSheet'?'Check mattress depth before choosing':'Check dimensions and request details',zh:p.productType.key==='fittedSheet'?'选购前核对床垫深度':'核对尺寸并询问详情',ar:'تحقق من المقاس واطلب التفاصيل',hi:'माप जाँचें और जानकारी पूछें'};
  const countText=p.threadCount?`, ${threadCountLabel(p,lang)}`:'';
  const meta=`${lead[lang]} — ${p.fabricType[lang as 'en']} ${p.pattern[lang as 'en']}${countText}. ${ending[lang]}.`;
 return {description,selection,facts,meta};
}
export function productSchema(p:Product,lang:string,origin:string){const f=productFacts(p);const d=productDescription(p,lang);const w=specWords[lang];return {'@context':'https://schema.org','@type':'Product',name:`${p.productType[lang as 'en']} · ${p.id}`,sku:p.id,url:origin+'/'+lang+'/product/'+p.id.toLowerCase()+'/',description:d.description+' '+d.selection,image:origin+p.imageUrl,brand:{'@type':'Brand',name:'SlumbaZEN'},...(p.fabricType.key==='softTex'?{}:{material:p.fabricType[lang as 'en']}),color:copy[lang].white,size:productSizeLabel(p,lang),...(f.width?{width:{'@type':'QuantitativeValue',value:f.width,unitCode:'INH'}}:{}),additionalProperty:[...(p.threadCount?[{'@type':'PropertyValue',name:w.thread,value:p.threadCount,unitText:'threads per square inch'}]:[]),...(f.length?[{'@type':'PropertyValue',name:w.length,value:f.length,unitCode:'INH'}]:[]),...(f.nominal?[{'@type':'PropertyValue',name:w.nominal,value:f.nominal,unitCode:'INH'}]:[]),...(f.fit?[{'@type':'PropertyValue',name:w.fit,value:f.fit,unitCode:'INH'}]:[])]};}

/** Dimensions used by the public size guide, derived from catalogue records. */
export function catalogueSizeDimensions(lang:string){
 const w=specWords[lang];const find=(type:string,test:(f:ReturnType<typeof productFacts>)=>boolean)=>products.find(p=>p.productType.key===type&&test(productFacts(p)))!;
 const fitted=[42,60,72].map(width=>{const f=productFacts(find('fittedSheet',f=>f.nominal===width));return `${w.nominal}: ${measure(f.nominal!,lang)}; ${w.fit}: ${measure(f.fit!,lang)}`});
 const pair=(p:Product)=>{const f=productFacts(p);return f.listed?.map(n=>measure(n,lang)).join(' × ')||p.size[lang as 'en']};
 const list=(type:string)=>[...new Set(products.filter(p=>p.productType.key===type).map(p=>productFacts(p).listed?.join(' × ')).filter(Boolean))].join(' / ')+' '+w.inch;
 return [...fitted,pair(find('pillowCase',()=>true)),pair(find('flatSheet',f=>f.width===72)),list('bolsterCase'),pair(find('duvetCover',f=>f.width===70)),pair(find('flatSheet',f=>f.width===90)),pair(find('duvetCover',f=>f.width===90)),pair(find('duvetCover',f=>f.width===100)),pair(find('flatSheet',f=>f.width===110)),list('towel')];
}

// Retained bath-mat reference from the original towel page; no invented SKU or offer.
export const bathMatReference={listed:[18,28],weight:8};


export const catalogueWords:Record<string,Record<string,string>>={
 th:{price:'ราคาตามแค็ตตาล็อก',salesUnit:'หน่วยขาย',salesPending:'สอบถามว่าราคานี้คิดต่อชิ้น ต่อแพ็ก หรือต่อโหล',note:'สิ่งที่ควรตรวจสอบ',pillowNote:'แค็ตตาล็อกระบุ 20 × 30 × 6 นิ้ว กรุณาให้ร้านยืนยันว่าตัวเลข 6 นิ้วหมายถึงส่วนใดของปลอกก่อนเทียบกับหมอน',fittedNote:'ขนาดเรียกบอกความกว้างที่นอน ควรวัดความยาวและความหนารวมที่นอนและท็อปเปอร์ แล้วให้ร้านตรวจขนาดผ้าปูอีกครั้ง',countBasis:'จำนวนเส้นด้ายใช้ตัวเลขจากแค็ตตาล็อก หน่วยต่อตารางนิ้วตามที่ร้านยืนยัน โปรดขอวิธีนับจากผู้ผลิตเมื่อต้องการเทียบข้ามรุ่น'},
 en:{price:'Catalogue price',salesUnit:'Sales unit',salesPending:'Confirm whether the price is per piece, pack or dozen.',note:'Details to confirm',pillowNote:'The catalogue lists 20 × 30 × 6 inches. Confirm what the 6-inch measurement describes before matching a pillow.',fittedNote:'The nominal size describes mattress width. Measure mattress length and total depth including any topper, then confirm finished sheet dimensions.',countBasis:'Counts come from the catalogue, with the square-inch reporting unit confirmed by the owner. Ask for the supplier counting method when comparing items.'},
 zh:{price:'目录价格',salesUnit:'销售单位',salesPending:'请确认价格按件、包还是打计算。',note:'需确认的细节',pillowNote:'目录标示为20 × 30 × 6英寸。与枕芯匹配前，请确认6英寸指枕套的哪个部位。',fittedNote:'标称尺寸表示床垫宽度。请测量床垫长度及含垫层的总厚度，并确认床笠成品尺寸。',countBasis:'纱线数来自目录，每平方英寸的标示单位由店方确认。跨款比较时请询问供应商的计数方法。'},
 ar:{price:'السعر المدرج في الكتالوج',salesUnit:'وحدة البيع',salesPending:'أكد إن كان السعر للقطعة أو العبوة أو الدزينة.',note:'تفاصيل تحتاج إلى تأكيد',pillowNote:'المقاس المدرج 20 × 30 × 6 بوصات. أكد ما الذي يمثله قياس 6 بوصات قبل مطابقة الوسادة.',fittedNote:'المقاس الاسمي يشير إلى عرض المرتبة. قس الطول والسمك الإجمالي مع الطبقة العلوية وأكد أبعاد الشرشف النهائية.',countBasis:'الأعداد من الكتالوج، وقد أكد المتجر وحدة العرض لكل بوصة مربعة. اطلب طريقة العد من المورد عند مقارنة الأصناف.'},
 hi:{price:'कैटलॉग मूल्य',salesUnit:'बिक्री इकाई',salesPending:'पुष्टि करें कि कीमत प्रति वस्तु, पैक या दर्जन है।',note:'पुष्टि करने योग्य विवरण',pillowNote:'कैटलॉग में 20 × 30 × 6 इंच दर्ज है। तकिये से मिलान से पहले पूछें कि 6 इंच किस हिस्से का माप है।',fittedNote:'नाममात्र आकार गद्दे की चौड़ाई दर्शाता है। टॉपर सहित कुल गहराई और लंबाई मापकर चादर के तैयार माप की पुष्टि करें।',countBasis:'धागों की संख्या कैटलॉग से है और प्रति वर्ग इंच की इकाई दुकान ने पुष्ट की है। तुलना के लिए आपूर्तिकर्ता की गिनती विधि पूछें।'}
};

/** Shared display and enquiry facts. An unknown sales unit never becomes a price total. */
export function productSpecificationRows(p:Product,lang:string):[string,string][]{
 const c=copy[lang];
 const w=specWords[lang];
 const v=catalogueWords[lang];
 const f=productFacts(p);
 const note=p.productType.key==='pillowCase'?v.pillowNote:
  p.productType.key==='bolsterCase'?w.bolster:f.fitted?v.fittedNote:w.careText;
 return [
  ['SKU',p.id],
  [c.type,p.productType[lang as 'en']],
  [c.material,p.fabricType[lang as 'en']],
  [c.color,p.color[lang as 'en']],
  [c.plain+' / '+c.striped,p.pattern[lang as 'en']],
  [w.size,productSizeLabel(p,lang)],
  [w.width,f.width?measure(f.width,lang):f.nominal?measure(f.nominal,lang)+' · '+w.nominal:w.confirm],
  [w.length,f.length?measure(f.length,lang):w.confirm],
  [w.fit,f.fit?measure(f.fit,lang):'—'],
  [w.thread,p.threadCount?threadCountLabel(p,lang):'—'],
  [w.weight,f.weight?new Intl.NumberFormat(lang).format(f.weight)+' '+w.lb+' · '+w.weightPending:'—'],
  [v.price,formatTHB(p.price,lang)],
  [v.salesUnit,v.salesPending],
  [w.contents,w.pack],
  [v.note,note]
 ];
}

registerDictionaryLocales(specWords,'spec');
registerDictionaryLocales(catalogueWords,'catalogue');
