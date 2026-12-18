import {NextResponse} from "next/server";
export async function POST(req:Request){
 try{
  const key=process.env.PI_API_KEY;if(!key)return NextResponse.json({error:"PI_API_KEY is not configured"},{status:503});
  const {paymentId,txid}=await req.json();
  if(typeof paymentId!=="string"||!/^[A-Za-z0-9_-]{5,200}$/.test(paymentId)||typeof txid!=="string"||txid.length<10)return NextResponse.json({error:"Invalid paymentId or txid"},{status:400});
  const r=await fetch(`https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/complete`,{method:"POST",headers:{Authorization:`Key ${key}`,"Content-Type":"application/json"},body:JSON.stringify({txid}),cache:"no-store"});
  const data=await r.json();
  // Only release a download after successful completion AND DB order verification.
  return NextResponse.json(data,{status:r.status});
 }catch{return NextResponse.json({error:"Pi completion failed"},{status:500});}
}
