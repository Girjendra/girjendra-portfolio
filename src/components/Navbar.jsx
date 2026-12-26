import { useState } from "react";
import "./Navbar.css";

const links=[["Home","home"],["About","about"],["Skills","skills"],["Experience","experience"],["Projects","projects"],["Journey","journey"],["Terminal","terminal"],["Contact","contact"]];
export default function Navbar(){
 const [open,setOpen]=useState(false);
 return <nav className="site-nav"><div className="nav-inner"><a href="#home" className="nav-brand" onClick={()=>setOpen(false)}>GL<span>.</span></a><button className="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><span/><span/><span/></button><div className={open?"nav-links open":"nav-links"}>{links.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}</div></div></nav>
}