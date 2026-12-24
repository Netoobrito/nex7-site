import React,{useEffect,useRef,useState} from 'react';

// Escreve o texto palavra por palavra quando ele entra na tela. Trechos entre *asteriscos* ficam grossos.
export default function RevealText({children,className=''}){
 const ref=useRef(null),[shown,setShown]=useState(()=>!('IntersectionObserver' in window));
 useEffect(()=>{
  if(shown)return;
  const seen=new IntersectionObserver(([e])=>{if(e.isIntersecting){setShown(true);seen.disconnect()}},{rootMargin:'0px 0px -14% 0px',threshold:.15});
  seen.observe(ref.current);return()=>seen.disconnect();
 },[shown]);
 let n=0;
 const words=(text,strong)=>text.split(/(\s+)/).map((w,i)=>!w.trim()?w:<span key={i} className={strong?'is-strong':undefined} style={{transitionDelay:(n++*24)+'ms'}}>{w}</span>);
 return <p ref={ref} className={'reveal-text '+(shown?'is-shown ':'')+className}>{children.split('*').map((part,i)=><React.Fragment key={i}>{words(part,i%2===1)}</React.Fragment>)}</p>;
}
