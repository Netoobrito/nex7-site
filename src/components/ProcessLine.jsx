import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {SEVEN} from '../utils/brandSeven';

// Linha do processo: sobe em degraus com a inclinação do corte do 7 e avança com a rolagem.
// Quem percorre a linha é a perna do 7; na chegada, a barra de cima se encaixa e fecha o símbolo.
// pouso: no celular a linha desce, então a peça se solta no fim e o 7 fecha logo abaixo dela
const CORTE=.748; // avanço horizontal para cada pixel de altura, igual ao da logo
const LARGO=740;
const perna=SEVEN[1],cx=(perna[0][0]+perna[3][0])/2,cy=(perna[0][1]+perna[2][1])/2;

function medir(w,n){
 if(w>=LARGO){
  const sobe=62,anda=sobe*CORTE,patamar=(w-66-anda*(n-1))/n,base=70+sobe*(n-1);
  const etapas=Array.from({length:n},(_,i)=>({left:i*(patamar+anda),top:base-i*sobe+34,width:patamar}));
  const pontos=etapas.flatMap((e,i)=>[[e.left,base-i*sobe],[e.left+patamar,base-i*sobe]]);
  return {etapas,pontos,altura:base+120,trecho:patamar,corte:Math.hypot(sobe,anda),escala:.021,pouso:0};
 }
 const desce=30,anda=desce*CORTE,trecho=104,x0=38+anda*(n-1);
 const etapas=Array.from({length:n},(_,i)=>({left:x0-i*anda+30,top:i*(trecho+desce)+8,width:w-(x0-i*anda+30)}));
 const pontos=etapas.flatMap((e,i)=>[[e.left-30,e.top-8],[e.left-30,e.top-8+trecho]]);
 return {etapas,pontos,altura:n*trecho+(n-1)*desce+62,trecho,corte:Math.hypot(desce,anda),escala:.0155,pouso:34};
}

export default function ProcessLine({steps}){
 const caixa=useRef(null),linha=useRef(null),peca=useRef(null);
 const [w,setW]=useState(1152),[ativa,setAtiva]=useState(-1),[fim,setFim]=useState(false);
 const n=steps.length,m=medir(w,n),d='M'+m.pontos.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L');
 useLayoutEffect(()=>{const o=new ResizeObserver(([e])=>setW(e.contentRect.width));o.observe(caixa.current);return()=>o.disconnect()},[]);
 useEffect(()=>{
  const el=caixa.current,path=linha.current,total=path.getTotalLength(),passo=m.trecho+m.corte;
  const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let quadro=0,agora=null;
  const alvo=()=>{if(parado)return 1;const r=el.getBoundingClientRect(),v=innerHeight;return Math.min(1,Math.max(0,(v*.86-r.top)/(v*.12+r.height)))};
  const desenhar=()=>{
   const a=alvo();agora=agora===null?a:agora+(a-agora)*.14;if(Math.abs(a-agora)<.0008)agora=a;
   const s=agora*total,p=path.getPointAtLength(s);
   path.style.strokeDasharray=s+' '+(total+1);
   peca.current.setAttribute('transform','translate('+p.x+' '+(p.y+m.pouso*Math.max(0,(agora-.9)/.1))+')');
   setAtiva(agora>0?Math.min(n-1,Math.floor((s+1)/passo)):-1);setFim(agora>.985);
   quadro=agora===a?0:requestAnimationFrame(desenhar);
  };
  const acordar=()=>{if(!quadro)quadro=requestAnimationFrame(desenhar)};
  desenhar();addEventListener('scroll',acordar,{passive:true});addEventListener('resize',acordar);
  return()=>{cancelAnimationFrame(quadro);removeEventListener('scroll',acordar);removeEventListener('resize',acordar)};
 },[w,n]);
 return <div className="linha7" ref={caixa} style={{height:m.altura}}>
  <svg width={w} height={m.altura} aria-hidden="true">
   <path className="linha7-trilho" d={d}/><path className="linha7-feito" ref={linha} d={d}/>
   <g ref={peca}><g className={'linha7-peca'+(fim?' fim':'')} transform={'scale('+m.escala+') translate('+-cx+' '+-cy+')'}>{SEVEN.map((p,i)=><polygon key={i} points={p.join(' ')}/>)}</g></g>
  </svg>
  <ol>{steps.map((s,i)=><li key={s.title} className={i<=ativa?'ativa':''} style={m.etapas[i]}><h3>{s.title}</h3><p>{s.sub}</p></li>)}</ol>
 </div>;
}
