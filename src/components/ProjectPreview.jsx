import React from 'react';

const telas=import.meta.glob('../assets/telas/*.webp',{eager:true,import:'default'});
const tela=(id,tipo,tema)=>telas['../assets/telas/'+id+'-'+tipo+'-'+tema+'.webp'];
// Tela real do projeto, no computador e no celular, acompanhando o tema do site
const Telas=({id})=>['claro','escuro'].map(t=><div key={t} className={'pv-telas '+t}><img src={tela(id,'pc',t)} width="1037" height="648" alt="" loading="lazy"/><img src={tela(id,'cel',t)} width="351" height="720" alt="" loading="lazy"/></div>);

// Miniaturas dos demais: fundo neutro e um único gesto de cada produto, com a letra e a cor dele.
const cenas={
 impulso:()=><><b>impulso</b><div>{[2,1,2].map((n,k)=><span key={k}>{Array.from({length:n},(_,i)=><i key={i}/>)}</span>)}</div></>,
 crm:()=><><b>R$ 16,4 mil</b><div><i/><i/><i/></div></>,
 stock:()=><div>{[82,24,62].map(w=><p key={w}><i style={{width:w+'%'}}/><b>{Math.round(w*.3)}</b></p>)}</div>,
 assist:()=><b>Como posso ajudar?</b>,
 whatsapp:()=><div><i/><i/><i/></div>,
 flow:()=><div><i/><i/><i/></div>,
};
export default function ProjectPreview({p}){const Cena=cenas[p.id];return <div className={'project-preview pv-'+p.id} aria-hidden="true">{Cena?<Cena/>:<Telas id={p.id}/>}</div>}
