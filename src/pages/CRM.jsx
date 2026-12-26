import React,{useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,money,stages,crmTotals,normalize} from '../utils/domain';
import jardim from '../assets/fotos/vertice-casa-jardim.webp';
import patio from '../assets/fotos/vertice-casa-patio.webp';
import claro from '../assets/fotos/vertice-apto-claro.webp';
import vista from '../assets/fotos/vertice-casa-vista.webp';
import varanda from '../assets/fotos/vertice-apto-varanda.webp';
import sobrado from '../assets/fotos/vertice-sobrado.webp';
import '../styles/marcas/crm.css';

const imoveis=[
 {id:'jardim',nome:'Casa com piscina',local:'Alto da Serra',info:'4 quartos, 320 m²',valor:1850000,foto:jardim},
 {id:'claro',nome:'Apartamento 402',local:'Centro',info:'2 quartos, 74 m²',valor:420000,foto:claro},
 {id:'patio',nome:'Casa Pátio',local:'Jardim Europa',info:'3 quartos, 240 m²',valor:1280000,foto:patio},
 {id:'varanda',nome:'Apartamento 1101',local:'Parque Sul',info:'3 quartos, 98 m²',valor:640000,foto:varanda},
 {id:'vista',nome:'Casa do Bosque',local:'Vila Nova',info:'5 quartos, 410 m²',valor:2300000,foto:vista},
 {id:'sobrado',nome:'Sobrado 27',local:'Bela Vista',info:'3 quartos, 180 m²',valor:890000,foto:sobrado},
];
const seed=[['jardim','Mariana Couto','Negociação'],['claro','Paulo Teles','Novo lead'],['patio','Família Arantes','Proposta'],['varanda','Renata Dias','Proposta'],['vista','Otávio Reis','Novo lead'],['sobrado','Lívia Prado','Ganho']].map(([imovel,name,stage],i)=>({id:'v'+i,imovel,name,stage,value:imoveis.find(x=>x.id===imovel).valor}));
const inteiro=n=>money(n).replace(/,00$/,'');
const nomes={'Novo lead':'Visita','Proposta':'Proposta','Negociação':'Negociação','Ganho':'Vendido','Perdido':'Desistiu'};

export default function CRM(){
 const [leads,setLeads,limpar]=useStorage('crm-v2',seed);
 const [busca,setBusca]=useState(''),[filtro,setFiltro]=useState(null),[nova,setNova]=useState(false),[aviso,setAviso]=useState('');
 const casa=l=>imoveis.find(x=>x.id===l.imovel)||imoveis[0];
 const total=crmTotals(leads),vis=leads.filter(l=>normalize([l.name,casa(l).nome,casa(l).local].join(' ')).includes(normalize(busca))&&(!filtro||l.stage===filtro));
 function criar(e){e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('nome')).trim();if(!name)return;
  setLeads(l=>[{id:uid(),name,imovel:f.get('imovel'),value:Number(f.get('valor')),stage:'Novo lead'},...l]);setNova(false);setFiltro(null);setBusca('');setAviso(name+' entrou em Visita.')}
 return <div className="marca crm"><DemoBar onReset={()=>{if(confirm('Reiniciar as negociações fictícias?')){limpar();setFiltro(null);setBusca('');setNova(false);setAviso('')}}}/>
  <main>
   <header><strong>Vértice<small>Imóveis</small></strong><button className={nova?'lk':'bt'} aria-expanded={nova} onClick={()=>setNova(v=>!v)}>{nova?'Fechar':'Nova negociação'}</button></header>
   {nova&&<form onSubmit={criar}><label>Cliente<input name="nome" required maxLength={80} autoFocus/></label><label>Imóvel<select name="imovel">{imoveis.map(i=><option key={i.id} value={i.id}>{i.nome}, {i.local}</option>)}</select></label><label>Valor da proposta (R$)<input name="valor" type="number" min="0" max="100000000" step=".01" required/></label><button className="bt">Adicionar</button></form>}
   <div className="crm-total"><h1>{inteiro(total.open)}</h1><p>em negociação<br/><b>{inteiro(total.won)}</b> já vendidos</p></div>
   <div className="crm-funil" role="group" aria-label="Filtrar por etapa">{stages.map((s,i)=>{const r=leads.filter(l=>l.stage===s),v=r.reduce((a,l)=>a+l.value,0);return <button key={s} aria-pressed={filtro===s} className={filtro&&filtro!==s?'fora':''} style={{'--v':Math.max(v,1),'--i':i}} onClick={()=>setFiltro(f=>f===s?null:s)}><i/><span>{nomes[s]}</span><b>{r.length}</b><small>{inteiro(v)}</small></button>})}</div>
   <div className="crm-barra"><h2>{filtro?nomes[filtro]:'Todas as negociações'}</h2><p role="status">{aviso}</p><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Buscar cliente, imóvel ou bairro" aria-label="Buscar cliente, imóvel ou bairro"/></div>
   <ul className="crm-lista">{vis.map(l=>{const c=casa(l);return <li key={l.id}><img src={c.foto} width="800" height="600" alt={c.nome} loading="lazy"/><div><h3>{c.nome}</h3><b>{inteiro(l.value)}</b></div><p>{c.local}. {c.info}</p><div className="crm-pe"><span>{l.name}</span><select value={l.stage} aria-label={'Etapa de '+l.name} onChange={e=>{const v=e.target.value;setLeads(r=>r.map(x=>x.id===l.id?{...x,stage:v}:x));setAviso(l.name+' passou para '+nomes[v]+'.')}}>{stages.map(s=><option key={s} value={s}>{nomes[s]}</option>)}</select><button className="lk" aria-label={'Excluir '+l.name} onClick={()=>{if(confirm('Excluir esta negociação fictícia?'))setLeads(r=>r.filter(x=>x.id!==l.id))}}>Excluir</button></div></li>})}</ul>
   {!vis.length&&<p className="vazio">Nenhuma negociação aqui.</p>}
   <footer>Imobiliária, clientes e valores fictícios. Sistema Next CRM, criado pela NEX7.</footer>
  </main>
 </div>;
}
