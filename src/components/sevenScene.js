import {WebGLRenderer,Scene,PerspectiveCamera,Group,Shape,ExtrudeGeometry,Mesh,MeshPhysicalMaterial,MeshBasicMaterial,PlaneGeometry,CanvasTexture,PMREMGenerator,Color,ACESFilmicToneMapping,DirectionalLight,DoubleSide,Vector2,SRGBColorSpace} from 'three';
import {SEVEN,SEVEN_X,SEVEN_W,SEVEN_H} from '../utils/brandSeven';

const UNIT=4/SEVEN_W;

// Luz frontal em faixas diagonais e suaves, no mesmo ângulo da logo.
function softbox(){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),r=g.createLinearGradient(60,60,452,452);
 [[0,0],[.2,.05],[.34,.55],[.38,.95],[.41,.3],[.52,.06],[.64,.04],[.76,.45],[.82,.12],[1,0]].forEach(([at,a])=>r.addColorStop(at,'rgba(150,185,255,'+a+')'));
 g.fillStyle=r;g.fillRect(0,0,512,512);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;
}

// Estúdio de luz: faixas claras e azuis que aparecem como reflexo no vidro.
function studio(renderer){
 const room=new Scene();room.background=new Color('#050b1c');
 const light=(color,power,w,h,x,y,z)=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({color:new Color(color).multiplyScalar(power),side:DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)};
 light('#ffffff',9,7,1.1,0,6,3);light('#ffffff',5,.8,7,-6,1,3);light('#2f6bff',9,2.4,7,6,0,2);light('#0040fc',8,8,2,0,-6,2);light('#7da6ff',4,5,5,0,2,-7);
 const sweep=new Mesh(new PlaneGeometry(17,17),new MeshBasicMaterial({map:softbox(),side:DoubleSide,transparent:true,color:new Color(3.2,3.2,3.2)}));sweep.position.set(0,0,8);sweep.lookAt(0,0,0);room.add(sweep);
 const pmrem=new PMREMGenerator(renderer),target=pmrem.fromScene(room,.02);
 room.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});pmrem.dispose();
 return target;
}

// Inclina de leve as normais das faces planas para a luz correr por elas como em vidro curvo.
function pillow(geo){
 geo.computeBoundingBox();const b=geo.boundingBox,cx=(b.min.x+b.max.x)/2,cy=(b.min.y+b.max.y)/2,w=b.max.x-b.min.x,h=b.max.y-b.min.y,p=geo.attributes.position,n=geo.attributes.normal;
 for(let i=0;i<n.count;i++){const z=n.getZ(i);if(Math.abs(z)<.98)continue;const x=(p.getX(i)-cx)/w*.55,y=(p.getY(i)-cy)/h*.45,l=Math.hypot(x,y,1);n.setXYZ(i,x/l,y/l,Math.sign(z)/l)}
}

function glow(){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 const r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(0,64,252,.85)');r.addColorStop(.45,'rgba(0,64,252,.3)');r.addColorStop(1,'rgba(0,64,252,0)');
 g.fillStyle=r;g.fillRect(0,0,256,256);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t;
}

export function mountSeven(canvas,{still=false,onReady}={}){
 const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 const scene=new Scene(),camera=new PerspectiveCamera(28,1,.1,60),env=studio(renderer);
 scene.environment=env.texture;
 const key=new DirectionalLight('#ffffff',1.6);key.position.set(-3,5,6);scene.add(key);

 const group=new Group();scene.add(group);
 const glass=new MeshPhysicalMaterial({color:'#a9c4ff',roughness:.12,metalness:0,transmission:1,thickness:.9,ior:1.5,dispersion:4,attenuationColor:new Color('#1450ff'),attenuationDistance:1.6,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25,specularIntensity:1});
 SEVEN.forEach(points=>{
  const shape=new Shape();
  points.forEach(([x,y],i)=>{const px=(x-SEVEN_X-SEVEN_W/2)*UNIT,py=(SEVEN_H/2-y)*UNIT;i?shape.lineTo(px,py):shape.moveTo(px,py)});shape.closePath();
  const geo=new ExtrudeGeometry(shape,{depth:.46,bevelEnabled:true,bevelThickness:.05,bevelSize:.035,bevelOffset:-.035,bevelSegments:5});
  geo.translate(0,0,-.23);pillow(geo);group.add(new Mesh(geo,glass));
 });
 // Filamento de luz dentro do vidro.
 const core=new MeshBasicMaterial({color:new Color('#8fdcff').multiplyScalar(2.4)});
 [[[15250,410],[19560,410],[19660,320],[15346,320]],[[17560,1390],[17680,1390],[16440,3060],[16310,3060]]].forEach(points=>{
  const shape=new Shape(points.map(([x,y])=>new Vector2((x-SEVEN_X-SEVEN_W/2)*UNIT,(SEVEN_H/2-y)*UNIT)));
  const geo=new ExtrudeGeometry(shape,{depth:.05,bevelEnabled:false});geo.translate(0,0,-.1);group.add(new Mesh(geo,core));
 });
 const halo=new Mesh(new PlaneGeometry(4.9,4),new MeshBasicMaterial({map:glow(),transparent:true,depthWrite:false,toneMapped:false}));
 halo.position.z=-1.6;scene.add(halo);

 let frame=0,visible=true,rx=0,ry=0,tx=0,ty=0,first=true;
 const render=time=>{
  const t=time/1000,scroll=still?0:Math.min(1.2,window.scrollY/window.innerHeight);
  const goalY=-.42+(still?0:tx*.5+Math.sin(t*.55)*.09)+scroll*.9,goalX=.14+(still?0:ty*.28+Math.sin(t*.42)*.04)+scroll*.25;
  const ease=first||still?1:.06;ry+=(goalY-ry)*ease;rx+=(goalX-rx)*ease;
  group.rotation.set(rx,ry,0);group.position.y=still?0:Math.sin(t*.7)*.04;
  halo.material.opacity=document.documentElement.dataset.theme==='light'?.32:1;
  renderer.render(scene,camera);
  if(first){first=false;onReady?.()}
 };
 const loop=time=>{render(time);frame=requestAnimationFrame(loop)};
 const start=()=>{cancelAnimationFrame(frame);if(still)render(0);else if(visible&&!document.hidden)frame=requestAnimationFrame(loop)};
 const resize=()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));renderer.setSize(w,h,false);
  camera.aspect=w/h;
  // Mantém o "7" inteiro no quadro, seja ele largo ou alto.
  camera.position.z=Math.max(4.9/(2*Math.tan(14*Math.PI/180)*camera.aspect),3.3/(2*Math.tan(14*Math.PI/180)));
  camera.updateProjectionMatrix();start();
 };
 const move=e=>{if(e.pointerType!=='mouse')return;tx=e.clientX/window.innerWidth*2-1;ty=e.clientY/window.innerHeight*2-1};
 const size=new ResizeObserver(resize),seen=new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()});
 size.observe(canvas);seen.observe(canvas);
 window.addEventListener('pointermove',move,{passive:true});document.addEventListener('visibilitychange',start);
 return()=>{cancelAnimationFrame(frame);size.disconnect();seen.disconnect();window.removeEventListener('pointermove',move);document.removeEventListener('visibilitychange',start);scene.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});env.dispose();renderer.dispose()};
}
