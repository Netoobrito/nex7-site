import React from 'react';

// Escreve o texto palavra por palavra quando `shown` liga. Trechos entre *asteriscos* ficam grossos.
export default function RevealText({children,shown}){
 let n=0;
 const words=(text,strong)=>text.split(/(\s+)/).map((w,i)=>!w.trim()?w:<span key={i} className={strong?'is-strong':undefined} style={{'--i':n++}}>{w}</span>);
 return <p className={shown?'reveal-text is-shown':'reveal-text'}>{children.split('*').map((part,i)=><React.Fragment key={i}>{words(part,i%2===1)}</React.Fragment>)}</p>;
}
