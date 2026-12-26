import React from 'react';

const telas=import.meta.glob('../assets/telas/*.webp',{eager:true,import:'default'});
const tela=(id,tipo,tema)=>telas['../assets/telas/'+id+'-'+tipo+'-'+tema+'.webp'];
// Tela real do projeto, no computador e no celular, acompanhando o tema do site
const Telas=({id})=>['claro','escuro'].map(t=><div key={t} className={'pv-telas '+t}><img src={tela(id,'pc',t)} width="1037" height="648" alt="" loading="lazy"/><img src={tela(id,'cel',t)} width="351" height="720" alt="" loading="lazy"/></div>);

export default function ProjectPreview({p}){return <div className={'project-preview pv-'+p.id} aria-hidden="true"><Telas id={p.id}/></div>}
