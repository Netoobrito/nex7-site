import React,{useEffect,useRef} from 'react';
import {SEVEN,SEVEN_X,SEVEN_W,SEVEN_H} from '../utils/brandSeven';

// Miniaturas dos serviços: todas nascem do corte inclinado do 7 da marca (skewX -36.8),
// que se move de um jeito em cada serviço.
const Corte=({children})=><g transform="translate(160 75) skewX(-36.8)">{children}</g>;
const Barra=({x,y=0,w,h,c})=><rect className={c} x={x-w/2} y={y-h/2} width={w} height={h}/>;
const fila=Array.from({length:23},(_,i)=>(i-11)*44);
const cenas=[
 // Sites: um corte que se abre e vira página
 <Corte><Barra c="az sv-abre" x={0} w={136} h={64}/><Barra c="fd sv-botao" x={-34} y={14} w={34} h={12}/></Corte>,
 // Sistemas: partes soltas que se alinham em um bloco
 <Corte>{[-45,-15,15,45].map((x,i)=><Barra key={x} c={(i===2?'az':'cz')+' sv-junta j'+i} x={x} w={26} h={64}/>)}</Corte>,
 // Agentes de IA: a voz do assistente
 <Corte>{[34,58,76,46,64].map((h,i)=><Barra key={i} c={(i===2?'az':'cz')+' sv-voz v'+i} x={(i-2)*28} w={14} h={h}/>)}</Corte>,
 // WhatsApp: uma mensagem chega, a resposta sai
 <Corte><Barra c="cz sv-chega" x={-26} y={-18} w={96} h={26}/><Barra c="az sv-responde" x={26} y={18} w={96} h={26}/></Corte>,
 // Automação: a fila anda sozinha e sai pronta do outro lado
 <><defs><clipPath id="sv-pronto"><rect x="0" y="-60" width="600" height="120"/></clipPath><clipPath id="sv-espera"><rect x="-600" y="-60" width="600" height="120"/></clipPath></defs><Corte>{['espera','pronto'].map(l=><g key={l} clipPath={'url(#sv-'+l+')'}><g className="sv-anda">{fila.map(x=><Barra key={x} c={l==='pronto'?'az':'cz'} x={x} w={22} h={48}/>)}</g></g>)}</Corte></>,
 // Integrações: as duas peças se encaixam e formam o 7
 <g transform={'translate(160 75) scale(.027) translate('+-(SEVEN_X+SEVEN_W/2)+' '+-SEVEN_H/2+')'}>{SEVEN.map((p,i)=><polygon key={i} className={'az sv-peca'+i} points={p.join(' ')}/>)}</g>,
];
export default function ServiceVisual({index}){
 const ref=useRef(null);
 // só anima enquanto aparece na tela
 useEffect(()=>{const o=new IntersectionObserver(([e])=>ref.current?.classList.toggle('vivo',e.isIntersecting));o.observe(ref.current);return()=>o.disconnect()},[]);
 return <div ref={ref} aria-hidden="true" className="service-visual"><svg viewBox="0 0 320 150">{cenas[index]}</svg></div>;
}
