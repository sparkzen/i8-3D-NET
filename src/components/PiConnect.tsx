 "use client";
import {useState} from "react";
declare global {
 interface Window { Pi?: {
  init:(config:{version:string;sandbox:boolean})=>void;
  authenticate:(scopes:string[],onIncomplete:(payment:any)=>void)=>Promise<{accessToken:string;user:{uid:string;username:string}}>;
 }}
}
export default function PiConnect(){
 const [status,setStatus]=useState("Open this app in Pi Browser to connect.");
 const [username,setUsername]=useState("");
 async function login(){
  try{
   if(!window.Pi) throw new Error("Pi SDK not detected. Open in Pi Browser.");
   window.Pi.init({version:"2.0",sandbox:process.env.NEXT_PUBLIC_PI_SANDBOX==="true"});
   const auth=await window.Pi.authenticate(["username","payments"],async()=>{setStatus("Incomplete payment detected. Reconcile it with support before granting downloads.");});
   const response=await fetch("/api/pi/me",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:auth.accessToken})});
   if(!response.ok) throw new Error("Server-side Pi identity verification failed.");
   setUsername(auth.user.username);setStatus("Pi identity verified by the server.");
  }catch(e){setStatus(e instanceof Error?e.message:"Authentication failed.");}
 }
 return <div style={{display:"grid",gap:10}}><button className="btn" type="button" onClick={login}>Connect with Pi</button>{username&&<strong>Connected: @{username}</strong>}<small className="muted">{status}</small></div>;
}
