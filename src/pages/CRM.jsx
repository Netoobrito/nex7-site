import React,{useState} from 'react';
import {ChevronLeft,ChevronRight,Plus,Search,Trash2,X} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,stages,crmTotals,normalize} from '../utils/domain';
import '../styles/marcas/crm.css';

const exemplo=[['Café Serrano','Lívia',2500,0],['Clínica Vértice','Otto',6400,0],['Empório Dália','Lívia',4500,1],['Hotel Miramar','Otto',12800,1],['Grupo Beta','Lívia',7800,2],['Oficina Norte','Otto',1600,2],['Livraria Horizonte','Lívia',3200,3]]
 .map(([name,contact,value,s],i)=>({id:'n'+i,name,contact,value,stage:stages[s]}));
const reais=n=>Number(n).toLocaleString('pt-BR',{maximumFractionDigits:0});
const curto=n=>n>=1000?(n/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+'k':String(n);
const titulo={'Novo lead':'Na mão'};

export default function CRM(){
 const [cartas,setCartas,limpar]=useStorage('crm-mesa',exemplo);
 const [busca,setBusca]=useState(''),[nova,setNova]=useState(false),[leva,setLeva]=useState(null),[alvo,setAlvo]=useState(null),[aviso,setAviso]=useState('');
 const total=crmTotals(cartas),q=normalize(busca);
 const jogar=(id,etapa)=>{const c=cartas.find(x=>x.id===id);if(!c||c.stage===etapa)return;
  setCartas(l=>[...l.filter(x=>x.id!==id),{...c,stage:etapa}]);setAviso(etapa==='Ganho'?c.name+' fechou negócio: R$ '+reais(c.value)+'!':c.name+' foi para '+(titulo[etapa]||etapa)+'.')};
 function criar(e){e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('nome')).trim();if(!name)return;
  setCartas(l=>[...l,{id:uid(),name,contact:String(f.get('resp')).trim()||'Sem dono',value:Number(f.get('valor')),stage:stages[0]}]);setNova(false);setAviso(name+' entrou no jogo.')}
 return <div className="marca crm"><DemoBar onReset={()=>{if(confirm('Reiniciar a mesa de exemplo?')){limpar();setAviso('');setBusca('');setNova(false)}}}/>
  <main>
   <header>
    <div><h1>Next CRM</h1><p>Arraste a carta para outra casa ou use as setas.</p></div>
    <dl><div><dt>Na mesa</dt><dd>R$ {reais(total.open)}</dd></div><div className="ouro"><dt>Ganho</dt><dd key={total.won}>R$ {reais(total.won)}</dd></div></dl>
   </header>
   <div className="crm-barra"><label><Search size={18}/><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Procurar empresa ou vendedor" aria-label="Procurar empresa ou vendedor"/></label><p role="status">{aviso}</p><button onClick={()=>setNova(v=>!v)} aria-expanded={nova}>{nova?<X size={19}/>:<Plus size={19}/>}{nova?'Fechar':'Nova carta'}</button></div>
   {nova&&<form onSubmit={criar}><label>Empresa<input name="nome" required maxLength={40} autoFocus/></label><label>Vendedor<input name="resp" maxLength={30}/></label><label>Valor em reais<input name="valor" type="number" min="0" max="9999999" required/></label><button>Pôr na mesa</button></form>}
   <div className="crm-mesa">{stages.map((etapa,i)=>{const pilha=cartas.filter(c=>c.stage===etapa);return <section key={etapa} className={'casa c'+i+(alvo===etapa?' alvo':'')} aria-label={titulo[etapa]||etapa}
     onDragOver={e=>{e.preventDefault();if(alvo!==etapa)setAlvo(etapa)}} onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget))setAlvo(null)}} onDrop={e=>{e.preventDefault();jogar(leva||e.dataTransfer.getData('text/plain'),etapa);setAlvo(null);setLeva(null)}}>
     <h2>{titulo[etapa]||etapa}<span>{pilha.length}</span></h2>
     <ul>{pilha.map(c=>{const some=q&&!normalize(c.name+' '+c.contact).includes(q);return <li key={c.id} draggable onDragStart={e=>{e.dataTransfer.setData('text/plain',c.id);e.dataTransfer.effectAllowed='move';setLeva(c.id)}} onDragEnd={()=>{setLeva(null);setAlvo(null)}} className={'carta'+(leva===c.id?' leva':'')+(some?' some':'')}>
      <b aria-hidden="true">{curto(c.value)}</b><h3>{c.name}</h3><p>{c.contact}<br/>R$ {reais(c.value)}</p>
      <div><button aria-label={'Voltar '+c.name} disabled={!i} onClick={()=>jogar(c.id,stages[i-1])}><ChevronLeft size={20}/></button><button aria-label={'Tirar '+c.name+' da mesa'} onClick={()=>{if(confirm('Tirar '+c.name+' da mesa?'))setCartas(l=>l.filter(x=>x.id!==c.id))}}><Trash2 size={16}/></button><button aria-label={'Avançar '+c.name} disabled={i===stages.length-1} onClick={()=>jogar(c.id,stages[i+1])}><ChevronRight size={20}/></button></div>
     </li>})}</ul>
     {!pilha.length&&<span className="casa-vazia">Solte aqui</span>}
    </section>})}</div>
  </main>
 </div>;
}
