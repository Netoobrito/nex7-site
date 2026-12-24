import React,{useEffect,useRef} from 'react';
import {SEVEN as SHAPES,SEVEN_X as X0,SEVEN_W as W,SEVEN_H as H} from '../utils/brandSeven';

const COLORS={dark:'#8fb2ff',light:'#2055cc'};
const LEVELS=[.3,.5,.75];

function inside([x,y],poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if(yi>y!==yj>y&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit}return hit}

function build(width,height){
 const small=width<=760;
 const w=Math.min(width*(small?.94:.74),1040),scale=w/W,h=H*scale;
 const left=(width-w)/2,top=(height-h)*(small?.36:.5);
 const step=small?10:15,list=[];
 const add=(x,y,free)=>list.push({x,y,free,r:(free?.7:.8)+Math.random()*.8,level:Math.floor(Math.random()*LEVELS.length),phase:Math.random()*Math.PI*2,speed:.25+Math.random()*.45,angle:Math.random()*Math.PI*2,reach:.3+Math.random(),hx:Math.random()*width-x,hy:Math.random()*height-y,dx:0,dy:0});
 for(let y=step/2;y<h;y+=step)for(let x=step/2;x<w;x+=step){
  const px=x+(Math.random()-.5)*step*.55,py=y+(Math.random()-.5)*step*.55;
  if(SHAPES.some(s=>inside([px/scale+X0,py/scale],s)))add(left+px,top+py,false);
 }
 for(let i=0;i<(small?18:46);i++)add(Math.random()*width,Math.random()*height,true);
 return list;
}

export default function LogoParticles(){
 const ref=useRef(null);
 useEffect(()=>{
  const canvas=ref.current,ctx=canvas.getContext('2d');
  if(!ctx)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let width=0,height=0,points=[],frame=0,lastY=window.scrollY,spread=0,loose=1,mouse=null;
  const draw=time=>{
   const still=motion.matches,t=time/1000,y=window.scrollY;
   // A rolagem solta as partículas; parado, elas voltam a formar a marca.
   spread=still?0:Math.min(70,spread*.94+Math.abs(y-lastY)*.05);lastY=y;
   // Na abertura quem manda é o "7" de vidro: aqui os pontos ficam soltos e só formam a marca depois dela.
   loose=Math.max(0,1-Math.max(0,y-height*.35)/(height*.5));
   ctx.clearRect(0,0,width,height);
   ctx.fillStyle=COLORS[document.documentElement.dataset.theme]||COLORS.dark;
   LEVELS.forEach((alpha,level)=>{
    ctx.globalAlpha=alpha*(1-loose*.6);ctx.beginPath();
    for(const p of points){
     if(p.level!==level)continue;
     let tx=0,ty=0;
     if(!still){
      const sway=p.free?16:2.2;
      tx=Math.cos(t*p.speed+p.phase)*sway+Math.cos(p.angle)*spread*p.reach;
      ty=Math.sin(t*p.speed*.9+p.phase)*sway+Math.sin(p.angle)*spread*p.reach;
      if(mouse){const mx=p.x-mouse.x,my=p.y-mouse.y,d=Math.hypot(mx,my)||1;if(d<120){const push=(1-d/120)*26;tx+=mx/d*push;ty+=my/d*push}}
     }
     if(!p.free){tx+=p.hx*loose;ty+=p.hy*loose}
     p.dx=still?tx:p.dx+(tx-p.dx)*.09;p.dy=still?ty:p.dy+(ty-p.dy)*.09;
     const x=p.x+p.dx,py=p.y+p.dy;
     ctx.moveTo(x+p.r,py);ctx.arc(x,py,p.r,0,Math.PI*2);
    }
    ctx.fill();
   });
  };
  const loop=time=>{draw(time);frame=requestAnimationFrame(loop)};
  const start=()=>{cancelAnimationFrame(frame);frame=0;if(motion.matches)draw(0);else if(!document.hidden)frame=requestAnimationFrame(loop)};
  const resize=()=>{
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(!w||!h||(w===width&&h===height))return;
   width=w;height=h;
   const dpr=Math.min(window.devicePixelRatio||1,2);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
   points=build(w,h);start();
  };
  const move=e=>{mouse=e.pointerType==='mouse'?{x:e.clientX,y:e.clientY}:null};
  const leave=()=>{mouse=null};
  const scrolled=()=>{if(motion.matches)draw(0)};
  const theme=new MutationObserver(()=>{if(motion.matches)draw(0)});
  const size=new ResizeObserver(resize);
  size.observe(canvas);theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  window.addEventListener('pointermove',move,{passive:true});
  window.addEventListener('scroll',scrolled,{passive:true});
  document.documentElement.addEventListener('pointerleave',leave);
  document.addEventListener('visibilitychange',start);motion.addEventListener('change',start);
  resize();
  return()=>{cancelAnimationFrame(frame);size.disconnect();theme.disconnect();window.removeEventListener('pointermove',move);window.removeEventListener('scroll',scrolled);document.documentElement.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',start);motion.removeEventListener('change',start)};
 },[]);
 return <canvas ref={ref} className="logo-particles" aria-hidden="true"/>;
}
