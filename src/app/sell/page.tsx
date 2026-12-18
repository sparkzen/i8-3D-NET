 "use client";
import {useState} from "react";
import {supabase} from "@/lib/supabase";
export default function SellPage(){
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault(); setMessage("");
  if(!supabase){setMessage("Supabase is not configured. Add the environment variables in Vercel.");return;}
  const form=e.currentTarget; const data=new FormData(form);
  const file=data.get("model") as File; const title=String(data.get("title")||"");
  if(!file || !title){setMessage("Add a title and a 3D model file.");return;}
  const allowed=["stl","3mf","obj"];
  const ext=file.name.split(".").pop()?.toLowerCase()||"";
  if(!allowed.includes(ext)){setMessage("Only STL, 3MF and OBJ files are accepted.");return;}
  setBusy(true);
  const path=`${crypto.randomUUID()}/${file.name.replace(/[^a-zA-Z0-9._-]/g,"_")}`;
  const {error:uploadError}=await supabase.storage.from("digital-models").upload(path,file,{upsert:false});
  if(uploadError){setMessage(uploadError.message);setBusy(false);return;}
  const {error}=await supabase.from("products").insert({title,description:String(data.get("description")||""),price_pi:Number(data.get("price")),file_format:ext.toUpperCase(),category:String(data.get("category")||"Other"),file_path:path,status:"pending"});
  setBusy(false);
  if(error){setMessage("File uploaded but product record failed: "+error.message);return;}
  form.reset();setMessage("Submission received. A marketplace administrator must review and publish it.");
 }
 return <main><header className="wrap nav"><a className="brand" href="/">8i<span> 3D</span> MARKET</a><a href="/">← Marketplace</a></header><form className="form" onSubmit={submit}><div className="eyebrow">CREATOR STUDIO</div><h1>Upload a design</h1><p className="muted">List an original 3D-printable model for review.</p>
 <div className="field"><label>Design title</label><input name="title" required maxLength={100} placeholder="e.g. Modular Desk Organizer"/></div>
 <div className="field"><label>Description</label><textarea name="description" rows={4} required placeholder="Describe the model, print settings and included parts."/></div>
 <div className="field"><label>Category</label><select name="category"><option>Home & Living</option><option>Tools</option><option>Miniatures</option><option>Toys & Games</option><option>Art & Decor</option><option>Other</option></select></div>
 <div className="field"><label>Price (Pi)</label><input name="price" type="number" min="0" step="0.01" required/></div>
 <div className="field"><label>3D model file (STL, 3MF, OBJ)</label><input name="model" type="file" accept=".stl,.3mf,.obj" required/></div>
 <button className="btn" disabled={busy}>{busy?"Uploading…":"Submit design"}</button>{message&&<p className="notice">{message}</p>}
 <p className="notice">Seller authentication, ownership verification, moderation and paid downloads must be enabled before accepting real customer orders. This starter keeps new listings pending by default.</p></form></main>;
}
