import React,{useState} from 'react';
import {Check,Plus,Search,X} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,todayISO,isSlotTaken,normalize} from '../utils/domain';
import '../styles/marcas/agenda.css';

const hoje=todayISO();
const dia=n=>{const d=new Date(hoje+'T12:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const nomeDia=(iso,op)=>new Date(iso+'T12:00').toLocaleDateString('pt-BR',op);
const dias=[0,1,2,3,4,5,6].map(dia);
const equipe=['Bia','Caio','Lia'];
const servicos=['Corte','Coloração','Escova','Unhas'];
const horas=['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
const exemplo=[
 ['Marina',0,'09:00','Bia','Corte','Confirmado'],['Joana',0,'10:00','Lia','Unhas','Pendente'],['Rafael',0,'11:00','Caio','Corte','Confirmado'],
 ['Tereza',0,'14:00','Bia','Coloração','Confirmado'],['Duda',0,'15:00','Lia','Escova','Confirmado'],['Igor',0,'16:00','Caio','Corte','Pendente'],
 ['Paula',1,'10:00','Bia','Escova','Confirmado'],['Nina',1,'13:00','Lia','Unhas','Confirmado'],['Otávio',2,'09:00','Caio','Corte','Pendente'],['Sofia',3,'15:00','Bia','Coloração','Confirmado'],
].map(([client,d,time,staff,service,status],i)=>({id:'e'+i,client,date:dia(d),time,staff,service,status}));

export default function Agenda(){
 const [lista,setLista,limpar]=useStorage('agenda-estudio',exemplo);
 const [data,setData]=useState(hoje),[vaga,setVaga]=useState(null),[ficha,setFicha]=useState(null),[busca,setBusca]=useState(''),[aviso,setAviso]=useState('');
 const ativos=lista.filter(b=>b.status!=='Cancelado'),doDia=ativos.filter(b=>b.date===data),aberta=ativos.find(b=>b.id===ficha);
 const q=normalize(busca);
 const lateral=ativos.filter(b=>b.date>=hoje&&(q?normalize(b.client+' '+b.service+' '+b.staff).includes(q):b.status==='Pendente')).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const mostrar=()=>{if(innerWidth<=900)requestAnimationFrame(()=>document.getElementById('ag-lado')?.scrollIntoView({behavior:'smooth',block:'start'}))};
 const abrir=b=>{setData(b.date);setFicha(b.id);setVaga(null);setAviso('');mostrar()};
 const mudar=(id,status)=>{setLista(l=>l.map(b=>b.id===id?{...b,status}:b));setAviso(status==='Cancelado'?'Horário liberado.':'Presença confirmada.');if(status==='Cancelado')setFicha(null)};
 function marcar(e){
  e.preventDefault();const f=new FormData(e.currentTarget),client=String(f.get('cliente')).trim();
  if(!client||isSlotTaken(lista,data,vaga.time,vaga.staff))return;
  const b={id:uid(),client,service:f.get('servico'),staff:vaga.staff,date:data,time:vaga.time,status:'Confirmado'};
  setLista(l=>[...l,b]);setVaga(null);setFicha(b.id);setAviso('Prontinho, está marcado!');
 }
 const reiniciar=()=>{if(confirm('Reiniciar a agenda de exemplo?')){limpar();setVaga(null);setFicha(null);setBusca('');setAviso('');setData(hoje)}};
 return <div className="marca agenda"><DemoBar onReset={reiniciar}/>
  <main>
   <header><span className="ag-logo">agenda<i/></span><h1>{data===hoje?'Hoje':nomeDia(data,{weekday:'long'})}<small>{nomeDia(data,{day:'numeric',month:'long'})}, {doDia.length===1?'1 cliente':doDia.length+' clientes'}</small></h1></header>
   <div className="ag-dias" role="group" aria-label="Escolher o dia">{dias.map(d=>{const n=ativos.filter(b=>b.date===d).length;return <button key={d} aria-pressed={data===d} aria-label={nomeDia(d,{weekday:'long',day:'numeric',month:'long'})+', '+n+' marcados'} onClick={()=>{setData(d);setVaga(null);setFicha(null)}}><span>{nomeDia(d,{weekday:'short'}).replace('.','')}</span><b>{nomeDia(d,{day:'numeric'})}</b><em>{Array.from({length:Math.min(n,6)},(_,i)=><i key={i}/>)}</em></button>})}</div>
   <div className="ag-corpo">
    <section className="ag-quadro" aria-label="Horários do dia">
     <span/>{equipe.map((p,i)=><h2 key={p} className={'p'+i}><i>{p[0]}</i>{p}</h2>)}
     {horas.map(h=><React.Fragment key={h}><time>{h.slice(0,2)}h</time>{equipe.map((p,i)=>{
      const b=doDia.find(x=>x.time===h&&x.staff===p);
      if(b)return <button key={p} className={'ag-item p'+i+(b.status==='Pendente'?' pendente':'')+(ficha===b.id?' sel':'')} onClick={()=>abrir(b)}><b>{b.client}</b><span>{b.service}</span></button>;
      const sel=vaga?.time===h&&vaga.staff===p;
      return <button key={p} className={'ag-vaga'+(sel?' sel':'')} aria-label={'Marcar às '+h+' com '+p} onClick={()=>{setVaga({time:h,staff:p});setFicha(null);setAviso('');mostrar()}}><Plus size={20}/></button>;
     })}</React.Fragment>)}
    </section>
    <aside id="ag-lado">
     {vaga?<form onSubmit={marcar} key={vaga.time+vaga.staff}>
      <button type="button" className="ag-x" aria-label="Fechar" onClick={()=>setVaga(null)}><X/></button>
      <h2>{vaga.time.slice(0,2)}h com {vaga.staff}</h2>
      <label>Quem vem?<input name="cliente" required maxLength={40} placeholder="Nome do cliente" autoFocus/></label>
      <fieldset><legend>O que vai fazer?</legend>{servicos.map((s,i)=><label key={s}><input type="radio" name="servico" value={s} defaultChecked={!i}/><span>{s}</span></label>)}</fieldset>
      <button className="ag-ok">Marcar horário</button>
     </form>:aberta?<div>
      <button className="ag-x" aria-label="Fechar" onClick={()=>setFicha(null)}><X/></button>
      <h2>{aberta.client}</h2>
      <p className="ag-grande">{aberta.service} com {aberta.staff}<br/>{nomeDia(aberta.date,{weekday:'long',day:'numeric'})}, às {aberta.time.slice(0,2)}h</p>
      {aberta.status==='Pendente'?<button className="ag-ok" onClick={()=>mudar(aberta.id,'Confirmado')}>Confirmar presença</button>:<p className="ag-certo"><Check size={20}/> Presença confirmada</p>}
      <button className="ag-liberar" onClick={()=>mudar(aberta.id,'Cancelado')}>Cancelar e liberar o horário</button>
     </div>:<div>
      <h2>{q?'Encontrados':'Falta confirmar'}</h2>
      <label className="ag-busca"><Search size={19}/><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Procurar cliente" aria-label="Procurar cliente"/></label>
      <ul>{lateral.map(b=><li key={b.id}><button onClick={()=>abrir(b)}><b>{b.client}</b><span>{b.date===hoje?'hoje':nomeDia(b.date,{weekday:'long'})}, {b.time.slice(0,2)}h, {b.service.toLowerCase()}</span></button>{b.status==='Pendente'&&<button className="ag-conf" aria-label={'Confirmar '+b.client} onClick={()=>mudar(b.id,'Confirmado')}><Check size={22}/></button>}</li>)}</ul>
      {!lateral.length&&<p className="ag-grande">{q?'Ninguém com esse nome.':'Todo mundo confirmado!'}</p>}
     </div>}
     <p role="status" className="ag-aviso">{aviso}</p>
    </aside>
   </div>
  </main>
 </div>;
}
