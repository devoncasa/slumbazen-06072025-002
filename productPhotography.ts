import {registerDictionaryLocales} from './localeResources';
// Styling illustrations are deliberately separate from supplier product facts.
export const photographyCopy:Record<string,{short:string,detail:string}>= {
 th:{short:'ภาพประกอบ',detail:'ภาพจัดบรรยากาศประกอบ ไม่ใช่ภาพถ่ายของรหัสสินค้านี้ โปรดยึดข้อมูลจำเพาะของสินค้า'},
 en:{short:'Styling illustration',detail:'Illustrative room styling, not a photograph of this exact SKU. Use its listed specifications when comparing.'},
 zh:{short:'布置示意图',detail:'房间布置示意，并非此货号的实物照片；比较时请以商品规格为准。'},
 ar:{short:'صورة توضيحية للتنسيق',detail:'تنسيق توضيحي للغرفة وليس صورة فعلية لهذا الصنف؛ اعتمد مواصفاته المدرجة عند المقارنة.'},
 hi:{short:'सजावट का उदाहरण',detail:'कमरे की सजावट का उदाहरण, इस SKU की वास्तविक तस्वीर नहीं। तुलना में सूचीबद्ध विशेषताएँ देखें।'}
};

registerDictionaryLocales(photographyCopy,'photography');
