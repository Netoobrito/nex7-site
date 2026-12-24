import React,{useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,todayISO,isSlotTaken,normalize} from '../utils/domain';
import '../styles/marcas/agenda.css';

const hoje=todayISO();
const soma=n=>{const d=new Date(hoje+'T12:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fmt=(iso,op)=>new Date(iso+'T12:00').toLocaleDateString('pt-BR',op);
const dias=[0,1,2,3,4,5,6].map(soma);
const horas=['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
const equipes=['Equipe A','Equipe B','Equipe C'];
const servicos=['Reunião comercial','Consultoria','Atendimento técnico','Apresentação de proposta'];
const seed=[
 {id:'a1',client:'Empresa Alfa',service:'Consultoria',staff:'Equipe A',date:hoje,time:'09:00',status:'Confirmado'},
 {id:'a2',client:'Comércio Beta',service:'Reunião comercial',staff:'Equipe B',date:hoje,time:'10:00',status:'Pendente'},
 {id:'a3',client:'Grupo Delta',service:'Apresentação de proposta',staff:'Equipe A',date:hoje,time:'14:00',status:'Confirmado'},
 {id:'a4',client:'Serviços Aurora',service:'Atendimento técnico',staff:'Equipe C',date:soma(1),time:'11:00',status:'Pendente'},
];

export default function Agenda(){
 const [lista,setLista,limpar]=useStorage('agenda-v2',seed);
 const [data,setData]=useState(hoje),[hora,setHora]=useState(null),[busca,setBusca]=useState(''),[filtro,setFiltro]=useState('Todos'),[aviso,setAviso]=useState('');
 const doDia=lista.filter(b=>b.date===data&&b.status!=='Cancelado');
 const todos=lista.filter(b=>(filtro==='Todos'||b.status===filtro)&&normalize(b.client+' '+b.service+' '+b.staff).includes(normalize(busca))).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const mudar=(id,status)=>{setLista(l=>l.map(b=>b.id===id?{...b,status}:b));setAviso(status==='Cancelado'?'Atendimento cancelado.':'Atendimento confirmado.')};
 function marcar(e){e.preventDefault();const f=new FormData(e.currentTarget),client=String(f.get('cliente')).trim(),staff=f.get('equipe');
  if(!client)return;if(isSlotTaken(lista,data,hora,staff)){setAviso(staff+' já está ocupada nesse horário.');return}
  setLista(l=>[...l,{id:uid(),client,service:f.get('servico'),staff,date:data,time:hora,status:'Confirmado'}]);setHora(null);setAviso('Horário marcado.')}
 const Acoes=({b})=><span className="ag-acoes">{b.status==='Pendente'&&<button className="lk cor" onClick={()=>mudar(b.id,'Confirmado')} aria-label={'Confirmar '+b.client}>Confirmar</button>}{b.status!=='Cancelado'&&<button className="lk" onClick={()=>mudar(b.id,'Cancelado')} aria-label={'Cancelar '+b.client}>Cancelar</button>}</span>;
 return <div className="marca agenda"><DemoBar onReset={()=>{if(confirm('Reiniciar os agendamentos fictícios?')){limpar();setHora(null);setAviso('')}}}/>
  <main>
   <div className="ag-tela">
    <aside>
     <strong>Next Agenda</strong>
     <h1><b>{fmt(data,{day:'numeric'})}</b>{fmt(data,{weekday:'long'})}<br/>{fmt(data,{month:'long'})}</h1>
     <div className="ag-semana" role="group" aria-label="Escolher o dia">{dias.map(d=><button key={d} aria-pressed={d===data} aria-label={fmt(d,{weekday:'long',day:'numeric',month:'long'})} className={lista.some(b=>b.date===d&&b.status!=='Cancelado')?'tem':''} onClick={()=>{setData(d);setHora(null);setAviso('')}}><span>{fmt(d,{weekday:'narrow'})}</span>{fmt(d,{day:'numeric'})}</button>)}</div>
     <p role="status">{aviso||(doDia.length===1?'1 atendimento':doDia.length+' atendimentos')+(doDia.some(b=>b.status==='Pendente')?', '+doDia.filter(b=>b.status==='Pendente').length+' por confirmar':'')}</p>
    </aside>
    <ol className="ag-horas">{horas.map(h=><li key={h}><time>{h}</time><div>
     {doDia.filter(b=>b.time===h).map(b=><div key={b.id} className={'ag-item '+(b.status==='Pendente'?'pend':'')}><span><b>{b.client}</b><small>{b.service}, {b.staff}</small></span><Acoes b={b}/></div>)}
     {hora===h?<form onSubmit={marcar}><input name="cliente" aria-label="Cliente" placeholder="Nome do cliente" required maxLength={80} autoFocus/><select name="servico" aria-label="Serviço">{servicos.map(s=><option key={s}>{s}</option>)}</select><select name="equipe" aria-label="Equipe" defaultValue={equipes.find(x=>!isSlotTaken(lista,data,h,x))}>{equipes.map(s=><option key={s} disabled={isSlotTaken(lista,data,h,s)}>{s}</option>)}</select><button className="bt">Marcar</button><button type="button" className="lk" onClick={()=>setHora(null)}>Fechar</button></form>
      :equipes.some(x=>!isSlotTaken(lista,data,h,x))&&<button className="ag-livre" onClick={()=>{setHora(h);setAviso('')}} aria-label={'Marcar às '+h}>Marcar</button>}
    </div></li>)}</ol>
   </div>
   <section className="ag-todos"><div><h2>Todos os atendimentos</h2><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Buscar" aria-label="Buscar atendimento"/><select value={filtro} onChange={e=>setFiltro(e.target.value)} aria-label="Situação">{['Todos','Confirmado','Pendente','Cancelado'].map(x=><option key={x}>{x}</option>)}</select></div>
    <ul>{todos.map(b=><li key={b.id} className={b.status==='Cancelado'?'off':''}><span>{fmt(b.date,{day:'2-digit',month:'2-digit'})}, {b.time}</span><b>{b.client}</b><span>{b.service}</span><span>{b.status}</span></li>)}</ul>{!todos.length&&<p className="vazio">Nenhum atendimento encontrado.</p>}</section>
  </main>
 </div>;
}
