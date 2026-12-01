import {getStore} from '@netlify/blobs';
export default async function cleanup(){
 const store=getStore({name:'slumbazen-enquiry-receipts',consistency:'strong'});
 for await(const page of store.list({prefix:'receipt/',paginate:true}))for(const blob of page.blobs){
  const data=await store.get(blob.key,{type:'json'});
  if(data?.created<Date.now()-7*86400000)await store.delete(blob.key);
 }
}
export const config={schedule:'17 * * * *'};
