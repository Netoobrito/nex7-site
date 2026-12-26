import React,{useEffect,useRef,useState} from 'react';
import {SEVEN,SEVEN_X,SEVEN_W,SEVEN_H} from '../utils/brandSeven';

export default function HeroSeven(){
 const ref=useRef(null),[state,setState]=useState('loading');
 useEffect(()=>{
  let stop,gone=false;
  const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  import('./sevenScene').then(({mountSeven})=>{if(!gone)stop=mountSeven(ref.current,{still,onReady:()=>{if(!gone)setState('ready')}})}).catch(()=>{if(!gone)setState('flat')});
  return()=>{gone=true;stop?.()};
 },[]);
 return <div className={'hero-seven is-'+state} aria-hidden="true">
  <canvas ref={ref}/>
  <svg viewBox={SEVEN_X+' 0 '+SEVEN_W+' '+SEVEN_H}>{[0,1].map(v=><g key={v}>{SEVEN.map((p,i)=><polygon key={i} points={p.join(' ')}/>)}</g>)}</svg>
 </div>;
}
