import Link from "next/link";
import { supabase } from "@/lib/supabase";
import type { Product } from "@/lib/types";

async function getProducts(): Promise<Product[]> {
  if (!supabase) return [];
  const {data} = await supabase.from("products").select("id,title,description,price_pi,file_format,category,image_url,created_at,seller_id").eq("status","published").order("created_at",{ascending:false}).limit(9);
  return (data ?? []) as Product[];
}
export default async function Home() {
  const products = await getProducts();
  return <main>
    <header className="wrap nav"><Link className="brand" href="/">8i<span> 3D</span> MARKET</Link><nav className="navlinks"><Link href="/">Marketplace</Link><Link href="/sell">Sell designs</Link><Link href="/dashboard">Dashboard</Link></nav><Link className="btn" href="/sell">Start selling</Link></header>
    <section className="wrap hero"><div><div className="eyebrow">THE 3D CREATOR MARKETPLACE</div><h1>Bring your ideas<br/>into the <span style={{color:"#a995ff"}}>3D world.</span></h1><p>Discover original 3D-printable designs, support independent creators, and turn digital models into real-world creations.</p><Link className="btn" href="/sell">Upload your first design&nbsp; →</Link></div><div className="heroart" aria-label="3D printing illustration">◇</div></section>
    <section className="wrap"><div className="sectionhead"><div><div className="eyebrow">CURATED CREATIONS</div><h2>Explore designs</h2></div><span className="muted">STL · 3MF · OBJ</span></div>
    {products.length ? <div className="grid">{products.map(p=><article className="card" key={p.id}><div className="preview">⬡</div><div className="cardbody"><span className="tag">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p><div className="meta"><span className="price">{p.price_pi} π</span><span className="muted">{p.file_format}</span></div></div></article>)}</div> : <div className="empty">Your marketplace is ready for its first designs.<br/>Connect Supabase and publish products to display them here.</div>}
    </section><footer className="footer"><div className="wrap">© {new Date().getFullYear()} 8i 3D Market. A marketplace for original 3D creativity.</div></footer>
  </main>;
}
