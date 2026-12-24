import React from 'react';

// Cada miniatura é um recorte da marca, com as cores e a letra da própria demonstração.
const cenas={
 alvora:()=><><i className="sol"/><svg viewBox="0 0 400 110" preserveAspectRatio="none"><path fill="#a4725d" d="M0 40C50 10 90 20 140 38s90 10 140-14 90 0 120 14v72H0Z"/><path fill="#5f4a51" d="M0 66c70-30 120-14 190 0s140-20 210-8v52H0Z"/><path fill="#0b2531" d="M0 92c90-30 190-8 260 0s100-4 140-6v24H0Z"/></svg><b>Clareza para crescer.</b></>,
 impulso:()=><><b>Empurre</b><b>o trabalho</b><b>pra frente</b><p><i/><i/><i/></p></>,
 agenda:()=><><b>Hoje</b><div>{['p0','','p2','','p1','','p0 x','p1','','','p2 x','p0'].map((c,i)=><i key={i} className={c}/>)}</div></>,
 crm:()=><>{[['2,5k','Café Serrano'],['12,8k','Hotel Miramar'],['7,8k','Grupo Beta']].map(([v,n])=><div key={n}><b>{v}</b><span>{n}</span></div>)}</>,
 stock:()=><><b>NEXT<br/>STOCK</b><div>{[12,4,8].map((n,k)=><span key={k}>{Array.from({length:n},(_,i)=><i key={i}/>)}</span>)}</div></>,
 assist:()=><><i/><b>Oi. O que está te atrapalhando?</b></>,
 whatsapp:()=><><div><p>Oi! O que vai ser?</p><p>Brasa Duplo</p><p>Anotado! Mais alguma coisa?</p></div><b>R$ 36</b></>,
 flow:()=><svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice"><g fill="none" strokeWidth="13" strokeLinejoin="round"><path stroke="#e3212f" d="M-10 40H90L144 94H290L330 54H420"/><path stroke="#008c86" d="M-10 80H84L114 110H296L336 70H420"/><path stroke="#f5a300" d="M-10 146H94L114 126H420"/><path stroke="#7a3e9d" d="M-10 186H100L144 142H284L330 188H420"/></g><g fill="#fff" stroke="#111" strokeWidth="6"><rect x="164" y="80" width="28" height="76" rx="14"/><circle cx="360" cy="126" r="13"/></g><g transform="translate(248 94)"><rect x="-33" y="-15" width="66" height="30" rx="9" fill="#111" stroke="#fff" strokeWidth="3"/><path fill="#ffd400" d="M-23-6h12V5h-12ZM-6-6H6V5H-6ZM11-6h12V5H11Z"/></g></svg>,
};
export default function ProjectPreview({p}){const Cena=cenas[p.id];return <div className={'project-preview pv-'+p.id} aria-hidden="true">{Cena&&<Cena/>}</div>}
