import React from 'react';

// Miniaturas: fundo neutro e um único gesto de cada produto, com a letra e a cor dele.
const cenas={
 alvora:()=><><b>alvora</b><svg viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 112C92 111 120 96 192 77S312 36 400 5"/></svg></>,
 impulso:()=><><b>impulso</b><div>{[2,1,2].map((n,k)=><span key={k}>{Array.from({length:n},(_,i)=><i key={i}/>)}</span>)}</div></>,
 agenda:()=><><b>24</b><div><i/><i/><i/><i/></div></>,
 crm:()=><><b>R$ 16,4 mil</b><div><i/><i/><i/></div></>,
 stock:()=><div>{[82,24,62].map(w=><p key={w}><i style={{width:w+'%'}}/><b>{Math.round(w*.3)}</b></p>)}</div>,
 assist:()=><b>Como posso ajudar?</b>,
 whatsapp:()=><div><i/><i/><i/></div>,
 flow:()=><div><i/><i/><i/></div>,
};
export default function ProjectPreview({p}){const Cena=cenas[p.id];return <div className={'project-preview pv-'+p.id} aria-hidden="true">{Cena&&<Cena/>}</div>}
