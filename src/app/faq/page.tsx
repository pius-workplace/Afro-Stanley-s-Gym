 "use client";
import { useMemo, useState } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { faqs } from "@/lib/site";
import { Search, Plus, Minus } from "lucide-react";
export default function FAQ(){const [query,setQuery]=useState("");const [opened,setOpened]=useState<number|null>(0);const filtered=useMemo(()=>faqs.filter(f=>(f.q+" "+f.a).toLowerCase().includes(query.toLowerCase())),[query]);return <><PageHero eyebrow="GOOD TO KNOW" title="Questions, meet answers." text="A few helpful details to make your first conversation and visit easier." image="/images/gym/scene-01.jpg"/><section className="section-pad"><div className="wrap faq-wrap"><SectionHeading eyebrow="FREQUENTLY ASKED" title="What would you like to know?"/><div className="faq-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a question..." aria-label="Search frequently asked questions"/></div><div className="faq-list">{filtered.map((f,i)=><article className={`faq-item ${opened===i?"faq-open":""}`} key={f.q}><button onClick={()=>setOpened(opened===i?null:i)} aria-expanded={opened===i}><span>{f.q}</span>{opened===i?<Minus size={18}/>:<Plus size={18}/>}</button>{opened===i&&<p>{f.a}</p>}</article>)}</div>{filtered.length===0&&<p>No matching questions. Try another search or contact the team.</p>}</div></section></>}
