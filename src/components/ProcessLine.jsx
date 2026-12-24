import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Plus} from 'lucide-react';
import RevealText from './RevealText';
import {SEVEN} from '../utils/brandSeven';

// Linha do processo: sobe em degraus com a inclinação do corte do 7 e avança com a rolagem.
// Cada etapa abre a sua explicação ao toque, uma por vez, e a linha vai até ela.
// Quem percorre a linha é a perna do 7; na chegada, a barra de cima se encaixa e fecha o símbolo.
// pouso: no celular a linha desce, então a peça se solta no fim e o 7 fecha logo abaixo dela
const CORTE=.748; // avanço horizontal para cada pixel de altura, igual ao da logo
const LARGO=900;
const perna=SEVEN[1],cx=(perna[0][0]+perna[3][0])/2,cy=(perna[0][1]+perna[2][1])/2;
const parado=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

// extra: altura já aberta de cada explicação
function medir(w,extra){
 const n=extra.length;
 if(w>=LARGO){
  const sobe=62,anda=sobe*CORTE,patamar=(w-66-anda*(n-1))/n,base=70+sobe*(n-1),corte=Math.hypot(sobe,anda);
  const etapas=extra.map((_,i)=>({left:i*(patamar+anda),top:base-i*sobe+34,width:patamar+(i<n-1?anda-22:60)}));
  const pontos=etapas.flatMap((e,i)=>[[e.left,base-i*sobe],[e.left+patamar,base-i*sobe]]);
  return {etapas,pontos,inicio:extra.map((_,i)=>i*(patamar+corte)),rolagem:base+120,altura:Math.max(...etapas.map((e,i)=>e.top+86+extra[i])),escala:.021,pouso:0};
 }
 const desce=30,anda=desce*CORTE,x0=38+anda*(n-1),corte=Math.hypot(desce,anda);
 const etapas=[],pontos=[],inicio=[];let y=0,s=0;
 extra.forEach((e,i)=>{
  const x=x0-i*anda,trecho=108+e;
  etapas.push({left:x+30,top:y+8,width:w-x-30});pontos.push([x,y],[x,y+trecho]);inicio.push(s);
  y+=trecho+desce;s+=trecho+corte;
 });
 return {etapas,pontos,inicio,rolagem:y,altura:y+32,escala:.0155,pouso:34};
}

export default function ProcessLine({steps}){
 const n=steps.length,caixa=useRef(null),linha=useRef(null),peca=useRef(null),textos=useRef([]);
 const [w,setW]=useState(1152),[aberta,setAberta]=useState(null),[extra,setExtra]=useState(()=>steps.map(()=>0));
 const [ativa,setAtiva]=useState(-1),[fim,setFim]=useState(false);
 const m=medir(w,extra),d='M'+m.pontos.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L');
 const atual=useRef({}),motor=useRef(null);atual.current={m,aberta};
 useLayoutEffect(()=>{const o=new ResizeObserver(([e])=>setW(e.contentRect.width));o.observe(caixa.current);return()=>o.disconnect()},[]);

 // abre uma explicação enquanto fecha a outra
 useEffect(()=>{
  const de=extra,para=steps.map((_,i)=>i===aberta?textos.current[i].offsetHeight:0);
  if(de.every((v,i)=>v===para[i]))return;
  if(parado()){setExtra(para);return}
  let quadro,t0;
  const passo=t=>{t0??=t;const k=Math.min(1,(t-t0)/480),e=1-(1-k)**4;setExtra(para.map((v,i)=>k===1?v:de[i]+(v-de[i])*e));if(k<1)quadro=requestAnimationFrame(passo)};
  quadro=requestAnimationFrame(passo);return()=>cancelAnimationFrame(quadro);
 },[aberta,w]);

 // a linha segue a rolagem, mas nunca fica antes da etapa aberta
 useEffect(()=>{
  let quadro=0,agora=null;
  const desenhar=()=>{
   const {m,aberta}=atual.current,path=linha.current,total=path.getTotalLength(),v=innerHeight;
   let a=parado()?1:Math.min(1,Math.max(0,(v*.86-caixa.current.getBoundingClientRect().top)/(v*.12+m.rolagem)));
   if(aberta!==null)a=aberta===n-1?1:Math.max(a,(m.inicio[aberta]+(m.inicio[aberta+1]-m.inicio[aberta])*.5)/total);
   agora=agora===null?a:agora+(a-agora)*.14;if(Math.abs(a-agora)<.0008)agora=a;
   const s=agora*total,p=path.getPointAtLength(s);
   path.style.strokeDasharray=s+' '+(total+1);
   peca.current.setAttribute('transform','translate('+p.x+' '+(p.y+m.pouso*Math.max(0,(agora-.9)/.1))+')');
   setAtiva(agora>0?m.inicio.filter(x=>x<=s+1).length-1:-1);setFim(agora>.985);
   quadro=agora===a?0:requestAnimationFrame(desenhar);
  };
  const acordar=()=>{if(!quadro)quadro=requestAnimationFrame(desenhar)};
  motor.current=acordar;desenhar();addEventListener('scroll',acordar,{passive:true});addEventListener('resize',acordar);
  return()=>{cancelAnimationFrame(quadro);removeEventListener('scroll',acordar);removeEventListener('resize',acordar)};
 },[n]);
 useEffect(()=>motor.current?.(),[d,aberta]);

 return <div className="linha7" ref={caixa} style={{height:m.altura}}>
  <svg width={w} height={m.altura} aria-hidden="true">
   <path className="linha7-trilho" d={d}/><path className="linha7-feito" ref={linha} d={d}/>
   <g ref={peca}><g className={'linha7-peca'+(fim?' fim':'')} transform={'scale('+m.escala+') translate('+-cx+' '+-cy+')'}>{SEVEN.map((p,i)=><polygon key={i} points={p.join(' ')}/>)}</g></g>
  </svg>
  <ol>{steps.map((s,i)=>{const on=aberta===i;return <li key={s.title} className={(i<=ativa?'ativa':'')+(on?' aberta':'')} style={m.etapas[i]}>
   <div className="linha7-topo"><h3><button type="button" aria-expanded={on} aria-controls={'etapa-'+i} onClick={()=>setAberta(on?null:i)}>{s.title}<Plus size={19} aria-hidden="true"/></button></h3><p>{s.sub}</p></div>
   <div className="linha7-mais" id={'etapa-'+i} style={{height:extra[i],visibility:on||extra[i]?'visible':'hidden'}}><div ref={e=>{textos.current[i]=e}}><RevealText shown={on}>{s.text}</RevealText></div></div>
  </li>})}</ol>
 </div>;
}
