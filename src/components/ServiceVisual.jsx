import React from 'react';

// Miniaturas dos serviços: traço fino e um único ponto em azul, a cor da NEX7.
const saberes=[33,61,89,117];
const cenas=[
 // Sites: uma página e o clique
 <><path d="M70 160V44a8 8 0 0 1 8-8h164a8 8 0 0 1 8 8v116M70 62h180"/><rect className="az" x="92" y="88" width="66" height="24" rx="3"/><path className="sv-seta" d="M146 104l9 27 6-11 12-5z"/></>,
 // Sistemas: vários módulos em um só lugar
 <><rect x="92" y="33" width="60" height="38" rx="5"/><rect className="az" x="162" y="33" width="66" height="84" rx="5"/><rect x="92" y="81" width="60" height="36" rx="5"/></>,
 // Agentes de IA: um assistente ligado a tudo o que a empresa sabe
 <>{saberes.map(y=><path key={y} d={'M112 75C160 75 160 '+y+' 208 '+y}/>)}{saberes.map(y=><path key={y} className="li" pathLength="1" d={'M112 75C160 75 160 '+y+' 208 '+y}/>)}{saberes.map(y=><circle key={y} className="pt" cx="212" cy={y} r="5"/>)}<circle className="az" cx="106" cy="75" r="15"/></>,
 // WhatsApp: alguém respondendo
 <><path d="M122 32h76a22 22 0 0 1 22 22v24a22 22 0 0 1-22 22h-52l-22 20v-20h-2a22 22 0 0 1-22-22V54a22 22 0 0 1 22-22z"/>{[140,160,180].map(x=><circle key={x} className="az dg" cx={x} cy="66" r="5"/>)}</>,
 // Automação: o ciclo que roda sozinho
 <><rect x="84" y="39" width="152" height="72" rx="36"/><rect className="vo" x="84" y="39" width="152" height="72" rx="36" pathLength="100"/><path className="sv-ponta" d="M-5-9L5 0L-5 9"/></>,
 // Integrações: duas ferramentas com uma parte em comum
 <><path className="az" d="M160 44.4a42 42 0 0 1 0 61.2a42 42 0 0 1 0-61.2z"/><circle cx="131.2" cy="75" r="42"/><circle cx="188.8" cy="75" r="42"/></>,
];
export default function ServiceVisual({index}){return <div aria-hidden="true" className="service-visual"><svg viewBox="0 0 320 150">{cenas[index]}</svg></div>}
