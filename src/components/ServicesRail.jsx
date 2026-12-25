import React,{useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import ServiceVisual from './ServiceVisual';
import {SEVEN,SEVEN_X,SEVEN_W,SEVEN_H} from '../utils/brandSeven';

// Os serviços passam para o lado e o 7 da marca carrega junto:
// primeiro a barra de cima, da esquerda para a direita, depois a perna, de cima para baixo.
const [barra,perna]=SEVEN,BARRA=.64;
const comprimento=barra[1][0]-barra[0][0],topo=perna[0][1],descida=perna[2][1]-topo;
const pontos=l=>l.map(p=>p.join(',')).join(' ');

export default function ServicesRail({services,onPick}){
 const trilho=useRef(null),cheia=useRef(null),corte=useRef(null),arrasto=useRef(null),destino=useRef(null),n=services.length;
 const [atual,setAtual]=useState(0);
 const passo=()=>{const c=trilho.current.children;return c[1].offsetLeft-c[0].offsetLeft};
 const ir=i=>{
  destino.current=Math.max(0,Math.min(n-1,i));
  trilho.current.scrollTo({left:destino.current*passo(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 };
 const andar=d=>ir((destino.current??atual)+d); // toques seguidos nas setas se somam

 useEffect(()=>{
  const el=trilho.current;let quadro=0;
  const pintar=()=>{
   quadro=0;
   const pos=Math.max(0,Math.min(n-1,el.scrollLeft/passo())),p=(1+pos)/n;
   const b=Math.min(1,p/BARRA)*comprimento,l=Math.max(0,(p-BARRA)/(1-BARRA));
   cheia.current.setAttribute('points',pontos([barra[0],[barra[0][0]+b,barra[1][1]],[barra[3][0]+b,0],barra[3]]));
   corte.current.setAttribute('height',l*descida);
   setAtual(Math.round(pos));
  };
  const parou=()=>{destino.current=null};
  const pedir=()=>{quadro||=requestAnimationFrame(pintar)};
  pintar();el.addEventListener('scroll',pedir,{passive:true});el.addEventListener('scrollend',parou);
  const o=new ResizeObserver(pedir);o.observe(el);
  return()=>{cancelAnimationFrame(quadro);el.removeEventListener('scroll',pedir);el.removeEventListener('scrollend',parou);o.disconnect()};
 },[n]);

 // com o mouse dá para puxar; no toque a rolagem é a do próprio aparelho
 const pegar=e=>{
  if(e.pointerType!=='mouse'||e.button)return;
  destino.current=null;const el=trilho.current,x0=e.clientX,s0=el.scrollLeft,i0=Math.round(s0/passo());let dx=0;
  arrasto.current=false;
  const mover=v=>{dx=v.clientX-x0;if(Math.abs(dx)>5&&!arrasto.current){arrasto.current=true;el.classList.add('puxando')}if(arrasto.current)el.scrollLeft=s0-dx};
  const soltar=()=>{
   removeEventListener('pointermove',mover);removeEventListener('pointerup',soltar);removeEventListener('pointercancel',soltar);
   if(!arrasto.current)return;
   const pulos=Math.round(-dx/passo())||(Math.abs(dx)>60?-Math.sign(dx):0);
   ir(i0+pulos);setTimeout(()=>{el.classList.remove('puxando');arrasto.current=false},450);
  };
  addEventListener('pointermove',mover);addEventListener('pointerup',soltar);addEventListener('pointercancel',soltar);
 };

 return <div className="trilho7">
  <h2>O que <em>fazemos.</em></h2>
  <svg className={'trilho7-sete'+(atual===n-1?' completo':'')} viewBox={SEVEN_X+' 0 '+SEVEN_W+' '+SEVEN_H} aria-hidden="true">
   <defs><clipPath id="trilho7-perna"><rect ref={corte} x={SEVEN_X} y={topo} width={SEVEN_W} height="0"/></clipPath></defs>
   {SEVEN.map((p,i)=><polygon key={i} points={pontos(p)}/>)}
   <g><polygon ref={cheia}/><polygon points={pontos(perna)} clipPath="url(#trilho7-perna)"/></g>
  </svg>
  <div className="trilho7-setas">
   <button type="button" aria-label="Serviço anterior" disabled={atual===0} onClick={()=>andar(-1)}><ArrowLeft size={21}/></button>
   <button type="button" aria-label="Próximo serviço" disabled={atual===n-1} onClick={()=>andar(1)}><ArrowRight size={21}/></button>
  </div>
  <div className="trilho7-lista" ref={trilho} role="group" aria-label="Serviços" onPointerDown={pegar} onDragStart={e=>e.preventDefault()}>
   {services.map((s,i)=><a className={'service-card'+(i===atual?' atual':'')} href="#contato" key={s.title} onFocus={e=>{if(e.target.matches(':focus-visible'))ir(i)}} onClick={e=>{if(arrasto.current||(e.detail&&i!==atual)){e.preventDefault();if(!arrasto.current)ir(i);return}onPick(s.title)}}><ServiceVisual index={i}/><div className="service-body"><h3>{s.title}</h3><p>{s.description}</p></div></a>)}
  </div>
 </div>;
}
