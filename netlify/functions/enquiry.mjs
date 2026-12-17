import {getStore} from '@netlify/blobs';
import {receiveEnquiry} from '../../server/enquiry.mjs';
export default async function enquiry(req,context){
 try{return await receiveEnquiry(req,{
  production:context.deploy.context==='production',
  store:getStore({name:'slumbazen-enquiry-receipts',consistency:'strong'}),
  forward:body=>fetch('https://www.slumbazen.com/__forms.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body,signal:AbortSignal.timeout(15000),redirect:'error'})
 });}catch{return Response.json({error:'receipt_service_unavailable'},{status:503,headers:{'Cache-Control':'no-store'}});}
}
export const config={path:'/api/enquiry',rateLimit:{action:'rate_limit',aggregateBy:['ip','domain'],windowSize:60,windowLimit:8}};
