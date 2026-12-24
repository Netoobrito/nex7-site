import React,{useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,money,stages,crmTotals,normalize} from '../utils/domain';
import '../styles/marcas/crm.css';

const seed=[{id:'c1',name:'Empresa Alfa',contact:'Equipe comercial',value:4500,stage:'Proposta'},{id:'c2',name:'Grupo Beta',contact:'Equipe comercial',value:7800,stage:'Negociação'},{id:'c3',name:'Comércio Delta',contact:'Equipe A',value:2500,stage:'Novo lead'},{id:'c4',name:'Organização Horizonte',contact:'Equipe B',value:3200,stage:'Ganho'},{id:'c5',name:'Serviços Aurora',contact:'Equipe A',value:1600,stage:'Negociação'}];
const inteiro=n=>money(n).replace(/,00$/,'');

export default function CRM(){
 const [leads,setLeads,limpar]=useStorage('crm-v1',seed);
 const [busca,setBusca]=useState(''),[filtro,setFiltro]=useState(null),[nova,setNova]=useState(false),[aviso,setAviso]=useState('');
 const total=crmTotals(leads),vis=leads.filter(l=>normalize(l.name+' '+l.contact).includes(normalize(busca))&&(!filtro||l.stage===filtro));
 function criar(e){e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('nome')).trim();if(!name)return;
  setLeads(l=>[{id:uid(),name,contact:String(f.get('resp')).trim()||'Não informado',value:Number(f.get('valor')),stage:f.get('etapa')},...l]);setNova(false);setFiltro(null);setAviso(name+' foi adicionada.')}
 return <div className="marca crm"><DemoBar onReset={()=>{if(confirm('Reiniciar oportunidades fictícias?')){limpar();setFiltro(null);setBusca('');setAviso('')}}}/>
  <main>
   <header><strong>Next CRM</strong><h1>{inteiro(total.open)}<small>em aberto</small></h1><p>{inteiro(total.won)} em negócios ganhos</p></header>
   <div className="crm-funil" role="group" aria-label="Filtrar por etapa">{stages.map((s,i)=>{const r=leads.filter(l=>l.stage===s),v=r.reduce((a,l)=>a+l.value,0);return <button key={s} aria-pressed={filtro===s} className={filtro&&filtro!==s?'fora':''} style={{'--v':Math.max(v,1),'--i':i}} onClick={()=>setFiltro(f=>f===s?null:s)}><i/><span>{s}</span><b>{r.length}</b><small>{inteiro(v)}</small></button>})}</div>
   <div className="crm-barra"><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Buscar cliente ou responsável" aria-label="Buscar cliente ou responsável"/><p role="status">{aviso}</p><button className={nova?'lk':'bt'} aria-expanded={nova} onClick={()=>setNova(v=>!v)}>{nova?'Fechar':'Nova oportunidade'}</button></div>
   {nova&&<form onSubmit={criar}><label>Empresa<input name="nome" required maxLength={80} autoFocus/></label><label>Responsável<input name="resp" maxLength={80}/></label><label>Valor (R$)<input name="valor" type="number" min="0" max="100000000" step=".01" required/></label><label>Etapa<select name="etapa">{stages.map(s=><option key={s}>{s}</option>)}</select></label><button className="bt">Adicionar</button></form>}
   <ul className="crm-lista">{vis.map(l=><li key={l.id}><h2>{l.name}<small>{l.contact}</small></h2><select value={l.stage} aria-label={'Etapa de '+l.name} onChange={e=>{setLeads(r=>r.map(x=>x.id===l.id?{...x,stage:e.target.value}:x));setAviso(l.name+': '+e.target.value+'.')}}>{stages.map(s=><option key={s}>{s}</option>)}</select><b>{inteiro(l.value)}</b><button className="lk" aria-label={'Excluir '+l.name} onClick={()=>{if(confirm('Excluir esta oportunidade fictícia?'))setLeads(r=>r.filter(x=>x.id!==l.id))}}>Excluir</button></li>)}</ul>
   {!vis.length&&<p className="vazio">Nenhuma oportunidade aqui.</p>}
  </main>
 </div>;
}
