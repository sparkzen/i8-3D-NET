import {NextResponse} from "next/server";
export async function POST(req:Request){
 try{
  const key=process.env.PI_API_KEY;if(!key)return NextResponse.json({error:"PI_API_KEY is not configured"},{status:503});
  const {paymentId}=await req.json();
  if(typeof paymentId!=="string"||!/^[A-Za-z0-9_-]{5,200}$/.test(paymentId))return NextResponse.json({error:"Invalid paymentId"},{status:400});
  // TODO: verify stored order, buyer, product and exact price before approving.
  const r=await fetch(`https://api.minepi.com/v2/payments/${encodeURIComponent(paymentId)}/approve`,{method:"POST",headers:{Authorization:`Key ${key}`},cache:"no-store"});
  return NextResponse.json(await r.json(),{status:r.status});
 }catch{return NextResponse.json({error:"Pi approval failed"},{status:500});}
}
