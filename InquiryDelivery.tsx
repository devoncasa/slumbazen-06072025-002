import {enquiryLimits} from './shared/enquiryLimits.mjs';
import {registerDictionaryLocales} from './localeResources';
import React,{useRef,useState} from 'react';
export const deliveryWords:Record<string,string[]>={
en:['Send your enquiry','Your name','Email for our reply','Send enquiry','Sending…','Your enquiry was received. This is not an order confirmation. Availability, price and delivery timing still require confirmation.','We could not confirm receipt. Your details are still here; please try again or copy the message and contact us.','We use the contact details and requirements you provide to respond to this enquiry. The message is processed and stored through our website host, Netlify. Please avoid including sensitive information.','Complete the quantities above before sending.','Back to SlumbaZEN','Continue browsing',"This enquiry is too long. Shorten your requirements or split the enquiry before sending."],
th:['ส่งคำขอสอบถาม','ชื่อของคุณ','อีเมลสำหรับติดต่อกลับ','ส่งคำขอ','กำลังส่ง…','ระบบได้รับคำขอแล้ว ข้อความนี้ยังไม่ใช่การยืนยันคำสั่งซื้อ ต้องยืนยันสินค้าที่มี ราคา และกำหนดจัดส่งอีกครั้ง','ยังยืนยันการรับคำขอไม่ได้ ข้อมูลของคุณยังอยู่ กรุณาลองอีกครั้ง หรือคัดลอกข้อความแล้วติดต่อเรา','เราใช้ข้อมูลติดต่อและรายละเอียดที่คุณกรอกเพื่อตอบคำขอนี้ ข้อความจะประมวลผลและจัดเก็บผ่าน Netlify ผู้ให้บริการโฮสต์เว็บไซต์ กรุณาไม่ใส่ข้อมูลอ่อนไหว','กรอกจำนวนสินค้าให้ถูกต้องก่อนส่ง','กลับสู่ SlumbaZEN','เลือกดูสินค้าต่อ',"คำขอนี้ยาวเกินไป กรุณาย่อรายละเอียดหรือแบ่งส่งเป็นคำขอแยกกัน"],
zh:['发送咨询','您的姓名','回复邮箱','发送咨询','正在发送…','已收到您的咨询。这不是订单确认，库存、价格及配送时间仍需另行确认。','尚无法确认收到咨询。您的信息已保留，请重试或复制信息后联系我们。','我们使用您提供的联系方式及需求回复此次咨询。信息由网站托管服务商 Netlify 处理并存储，请勿提供敏感资料。','请先正确填写上方数量。','返回 SlumbaZEN','继续浏览',"咨询内容过长。请精简需求，或分成多次咨询后再发送。"],
ar:['أرسل استفسارك','اسمك','البريد الإلكتروني للرد','إرسال الاستفسار','جارٍ الإرسال…','تم استلام استفسارك. هذا ليس تأكيد طلب شراء؛ يجب تأكيد التوفر والسعر وموعد التوصيل.','تعذر تأكيد الاستلام. بياناتك ما زالت محفوظة هنا؛ حاول مجدداً أو انسخ الرسالة واتصل بنا.','نستخدم بيانات الاتصال والمتطلبات التي تقدمها للرد على هذا الاستفسار. تعالج الرسالة وتخزن عبر مضيف الموقع Netlify. يرجى تجنب المعلومات الحساسة.','أكمل الكميات أعلاه بشكل صحيح قبل الإرسال.','العودة إلى SlumbaZEN','تابع التصفح',"الاستفسار طويل جداً. يرجى اختصار المتطلبات أو تقسيمها إلى استفسارات منفصلة قبل الإرسال."],
hi:['पूछताछ भेजें','आपका नाम','जवाब के लिए ईमेल','पूछताछ भेजें','भेजा जा रहा है…','आपकी पूछताछ प्राप्त हुई। यह ऑर्डर की पुष्टि नहीं है। उपलब्धता, कीमत और डिलीवरी समय की पुष्टि बाकी है।','प्राप्ति की पुष्टि नहीं हो सकी। विवरण यहाँ सुरक्षित हैं; फिर प्रयास करें या संदेश कॉपी करके संपर्क करें।','हम आपके संपर्क विवरण और आवश्यकताओं का उपयोग इस पूछताछ का जवाब देने के लिए करते हैं। संदेश वेबसाइट होस्ट Netlify के माध्यम से संसाधित और संग्रहीत होता है। संवेदनशील जानकारी न दें।','भेजने से पहले ऊपर सही मात्राएँ भरें।','SlumbaZEN पर लौटें','देखना जारी रखें',"पूछताछ बहुत लंबी है। आवश्यकताओं का विवरण छोटा करें या उसे अलग-अलग पूछताछ में बाँटकर भेजें।"]
};
type Receipt={id:string,created:number};
const receipts=new Map<string,Receipt>();
const confirmedLeads=new Set<string>();
export class InquiryTooLongError extends Error {}
export async function deliverInquiry(fields:Record<string,string>,request:typeof fetch=fetch){
 // Storage is optional: blocked getters, quota errors and lost responses must
 // retain the same receipt throughout retries in this page session.
 const now=Date.now();
 for(const [key,value] of receipts)if(now<value.created||now-value.created>=86400000){receipts.delete(key);confirmedLeads.delete(value.id)}
 const signature=JSON.stringify([fields.language,fields.name?.trim(),fields.email?.trim(),fields.message]);
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(signature))),b=>b.toString(16).padStart(2,'0')).join('');
 let storage:Storage|null=null;
 try{storage=typeof sessionStorage==='undefined'?null:sessionStorage}catch{}
 let receipt=receipts.get(hash);
 if(!receipt)try{const saved=JSON.parse(storage?.getItem('slumbazen-receipt-'+hash)||'null');if(saved&&/^[a-f0-9-]{36}$/.test(saved.id)&&Number.isFinite(saved.created)&&now>=saved.created&&now-saved.created<86400000)receipt=saved;}catch{}
 receipt ||= {id:crypto.randomUUID(),created:now};
 const reference=receipt.id;
 const body=new URLSearchParams({...fields,submission_id:reference}).toString();
 if((fields.message?.length||0)>enquiryLimits.messageCharacters||new TextEncoder().encode(body).byteLength>enquiryLimits.bodyBytes)throw new InquiryTooLongError('Enquiry exceeds delivery limits');
 receipts.set(hash,receipt);
 try{storage?.setItem('slumbazen-receipt-'+hash,JSON.stringify(receipt));}catch{}
 const abort=new AbortController();const timer=setTimeout(()=>abort.abort(),20000);
 try{const response=await request('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body,signal:abort.signal});
 const result=await response.json();if(response.status!==200||result.received!==true||result.submission_id!==reference)throw Error('Receipt not confirmed');
 // Analytics failure must never turn a received enquiry into a customer-facing error.
 if(!fields['bot-field']&&typeof window!=='undefined'&&!confirmedLeads.has(reference)){
  let recorded=false;try{recorded=!!storage?.getItem('slumbazen-lead-'+reference)}catch{}
  confirmedLeads.add(reference);
  if(!recorded)try{(window as Window & {slumbazenTrackLead?: (language:string)=>void}).slumbazenTrackLead?.(fields.language)}catch{}
  try{storage?.setItem('slumbazen-lead-'+reference,'1')}catch{}
 }
 }finally{clearTimeout(timer)}
}
export default function InquiryDelivery({lang,message,valid,contact,onContactChange}:{lang:string,message:string,valid:boolean,contact:{name:string,email:string},onContactChange:(contact:{name:string,email:string})=>void}){
 const w=deliveryWords[lang];const [status,setStatus]=useState<'idle'|'sending'|'sent'|'error'|'too-long'>('idle');const form=useRef<HTMLFormElement>(null);const [sentSignature,setSentSignature]=useState('');
 const signature=JSON.stringify([lang,message,contact.name.trim(),contact.email.trim()]);const waiting=useRef(false);
 return <div className="inquiry-delivery"><h3>{w[0]}</h3><p className="small">{w[7]}</p><form ref={form} name="slumbazen-enquiry" method="POST" action="/__forms.html" onSubmit={async e=>{e.preventDefault();if(waiting.current||!valid||!e.currentTarget.reportValidity())return;waiting.current=true;setStatus('sending');const data=new FormData(e.currentTarget);const fields:Record<string,string>={'form-name':'slumbazen-enquiry',name:String(data.get('name')||'').trim(),email:String(data.get('email')||'').trim(),message,language:lang,'bot-field':String(data.get('bot-field')||'')};const submittedSignature=JSON.stringify([lang,message,fields.name,fields.email]);try{await deliverInquiry(fields);setSentSignature(submittedSignature);setStatus('sent')}catch(error){setStatus(error instanceof InquiryTooLongError?'too-long':'error')}finally{waiting.current=false}}}>
 <input type="hidden" name="form-name" value="slumbazen-enquiry"/><input type="hidden" name="language" value={lang}/><textarea hidden name="message" value={message} readOnly/><p hidden aria-hidden="true"><label>Leave empty<input name="bot-field" tabIndex={-1} autoComplete="off"/></label></p><div className="field-row"><label>{w[1]}<input name="name" required pattern={'.*\\S.*'} autoComplete="name" maxLength={120} value={contact.name} onChange={e=>onContactChange({...contact,name:e.target.value})}/></label><label>{w[2]}<input name="email" type="email" required autoComplete="email" maxLength={254} value={contact.email} onChange={e=>onContactChange({...contact,email:e.target.value})}/></label></div><button type="submit" disabled={!valid||status==='sending'||(status==='sent'&&sentSignature===signature)}>{status==='sending'?w[4]:w[3]}</button><p role="status" aria-live="polite" className="small">{!valid?w[8]:status==='too-long'?w[11]:status==='error'?w[6]:status==='sent'&&sentSignature===signature?w[5]:''}</p>
 </form></div>;
}

registerDictionaryLocales(deliveryWords,'delivery');
