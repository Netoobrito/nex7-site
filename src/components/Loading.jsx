import React from 'react';
import {SEVEN,SEVEN_X,SEVEN_W,SEVEN_H} from '../utils/brandSeven';

/* O 7 da marca se preenchendo enquanto a página chega. O mesmo desenho está no index.html, com o estilo,
   para aparecer antes de o site carregar. */
export default function Loading(){
 return <div className="carrega7" role="status" aria-label="Carregando"><svg viewBox={SEVEN_X+' 0 '+SEVEN_W+' '+SEVEN_H} aria-hidden="true">{[0,1].map(v=><g key={v}>{SEVEN.map((p,i)=><polygon key={i} points={p.join(' ')}/>)}</g>)}</svg></div>;
}
