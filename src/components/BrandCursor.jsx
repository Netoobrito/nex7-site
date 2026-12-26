import React,{useEffect,useRef} from 'react';
import {SEVEN,SEVEN_X,SEVEN_W,SEVEN_H} from '../utils/brandSeven';

const clicavel='a,button,summary,select,label,[role=button]';
const escrita='input,textarea';
/* O ponteiro é um cursor nativo com o corte da marca (home.css), por isso nunca atrasa.
   Este é só o acompanhante: a perna do 7 segue o mouse, e a barra de cima entra e completa o 7 no que dá para clicar. */
export default function BrandCursor(){
 const el=useRef(null);
 useEffect(()=>{
  const raiz=document.documentElement,fino=matchMedia('(hover:hover) and (pointer:fine)'),calmo=matchMedia('(prefers-reduced-motion:reduce)');
  raiz.classList.add('cursor-nex7');
  let x=0,y=0,cx=0,cy=0,quadro=0,antes=0,visivel=false;
  const n=el.current,some=()=>{visivel=false;n.classList.remove('visivel','inteiro','aperta')};
  const passo=t=>{const k=1-Math.exp(-Math.min(t-antes,50)/65);antes=t;cx+=(x-cx)*k;cy+=(y-cy)*k;
   n.style.transform=`translate3d(${cx}px,${cy}px,0)`;quadro=Math.abs(x-cx)+Math.abs(y-cy)>.2?requestAnimationFrame(passo):0};
  const alvo=e=>{const a=e.target instanceof Element?e.target:null,c=a?.closest(clicavel);
   n.classList.toggle('inteiro',!!c&&!c.disabled&&!a.closest(escrita));return !a?.closest(escrita)};
  const move=e=>{if(e.pointerType!=='mouse'||!fino.matches||calmo.matches){if(visivel)some();return}
   x=e.clientX;y=e.clientY;if(!visivel){cx=x;cy=y}
   visivel=true;n.classList.toggle('visivel',alvo(e));
   if(!quadro){antes=performance.now();quadro=requestAnimationFrame(passo)}};
  const aperta=()=>n.classList.add('aperta'),solta=()=>n.classList.remove('aperta');
  addEventListener('pointermove',move,{passive:true});addEventListener('pointerdown',aperta,{passive:true});addEventListener('pointerup',solta,{passive:true});addEventListener('pointercancel',solta,{passive:true});raiz.addEventListener('pointerleave',some);addEventListener('blur',some);
  return()=>{raiz.classList.remove('cursor-nex7');cancelAnimationFrame(quadro);removeEventListener('pointermove',move);removeEventListener('pointerdown',aperta);removeEventListener('pointerup',solta);removeEventListener('pointercancel',solta);raiz.removeEventListener('pointerleave',some);removeEventListener('blur',some)};
 },[]);
 return <div className="cursor7" ref={el} aria-hidden="true"><svg viewBox={SEVEN_X+' 0 '+SEVEN_W+' '+SEVEN_H}>{SEVEN.map((p,i)=><polygon key={i} points={p.join(' ')}/>)}</svg></div>;
}
