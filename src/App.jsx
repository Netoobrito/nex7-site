import React,{Suspense,lazy,useEffect,useState} from 'react';
import {projects} from './data/catalog';
import Home from './pages/Home';
import Loading from './components/Loading';
const Agenda=lazy(()=>import('./pages/Agenda'));
const CRM=lazy(()=>import('./pages/CRM'));
const Stock=lazy(()=>import('./pages/Stock'));
const Assist=lazy(()=>import('./pages/Assist'));
const WhatsApp=lazy(()=>import('./pages/WhatsApp'));
const Flow=lazy(()=>import('./pages/Flow'));
const Alvora=lazy(()=>import('./pages/Alvora'));
const Impulso=lazy(()=>import('./pages/Impulso'));
const pages={alvora:Alvora,impulso:Impulso,agenda:Agenda,crm:CRM,stock:Stock,assist:Assist,whatsapp:WhatsApp,flow:Flow};
function readHash(){const h=location.hash.slice(1)||'inicio';try{return decodeURIComponent(h)}catch{return h}}
export default function App(){const [hash,setHash]=useState(readHash);useEffect(()=>{const handler=()=>setHash(readHash());window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler)},[]);
 const route=hash.startsWith('/demo/')?hash.split('/')[2]:null;
 const project=projects.find(p=>p.id===route),Page=pages[route];
 useEffect(()=>{document.title=project?project.name+' | Demonstração NEX7':'NEX7 | Tecnologia sob medida';if(route){window.scrollTo({top:0,behavior:'instant'})}else{requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView({behavior:'smooth',block:'start'}))}},[hash,route,project]);
 if(route&&!Page)return <div className="not-found"><h1>Demonstração não encontrada</h1><a href="#projetos">Voltar ao portfólio</a></div>;
 return Page?<Suspense fallback={<Loading/>}><Page key={route} project={project}/></Suspense>:<Home key="home"/>;
}
