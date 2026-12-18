import {NextResponse} from "next/server";
export async function POST(req:Request){
 try{
  const {accessToken}=await req.json();
  if(typeof accessToken!=="string"||!accessToken)return NextResponse.json({error:"Missing access token"},{status:400});
  const r=await fetch("https://api.minepi.com/v2/me",{headers:{Authorization:`Bearer ${accessToken}`},cache:"no-store"});
  return NextResponse.json(await r.json(),{status:r.status});
 }catch{return NextResponse.json({error:"Pi identity verification failed"},{status:500});}
}
