import React,{useState} from 'react';
import {Check} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,todayISO,isSlotTaken,normalize} from '../utils/domain';
import salao from '../assets/fotos/lume-salao.webp';
import ambiente from '../assets/fotos/lume-ambiente.webp';
import corte from '../assets/fotos/lume-corte.webp';
import barba from '../assets/fotos/lume-barba.webp';
import completo from '../assets/fotos/lume-completo.webp';
import acabamento from '../assets/fotos/lume-acabamento.webp';
import caio from '../assets/fotos/lume-caio.webp';
import caioRosto from '../assets/fotos/lume-caio-rosto.webp';
import theo from '../assets/fotos/lume-theo.webp';
import theoRosto from '../assets/fotos/lume-theo-rosto.webp';
import igor from '../assets/fotos/lume-igor.webp';
import igorRosto from '../assets/fotos/lume-igor-rosto.webp';
import '../styles/marcas/agenda.css';

const soma=n=>{const d=new Date(todayISO()+'T12:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fmt=(iso,op)=>new Date(iso+'T12:00').toLocaleDateString('pt-BR',op);
const maiuscula=s=>s[0].toUpperCase()+s.slice(1);
const horas=['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00'];
const passou=(d,h)=>d===todayISO()&&h<=new Date().toTimeString().slice(0,5);
// Próximos seis dias de atendimento: fecha aos domingos, e o dia de hoje sai quando o expediente acaba.
const dias=[0,1,2,3,4,5,6,7].map(soma).filter(d=>new Date(d+'T12:00').getDay()&&!passou(d,horas.at(-1))).slice(0,6);
const servicos=[
 {nome:'Corte',min:40,preco:55,foto:corte,texto:'Tesoura ou máquina, com finalização.'},
 {nome:'Barba',min:30,preco:40,foto:barba,texto:'Desenho, toalha quente e hidratação.'},
 {nome:'Corte e barba',min:60,preco:85,foto:completo,texto:'O atendimento completo, sem pressa.'},
 {nome:'Acabamento',min:20,preco:25,foto:acabamento,texto:'Contorno e nuca entre um corte e outro.'},
];
const equipe=[
 {nome:'Caio Prado',curto:'Caio',foto:caio,rosto:caioRosto,faz:'Cortes clássicos'},
 {nome:'Théo Amaral',curto:'Théo',foto:theo,rosto:theoRosto,faz:'Degradê e barba'},
 {nome:'Igor Lins',curto:'Igor',foto:igor,rosto:igorRosto,faz:'Tesoura e cabelo longo'},
];
const [d0,d1]=dias;
const seed=[
 {id:'a1',client:'Marcos Vieira',service:'Corte e barba',staff:'Caio',date:d0,time:'10:00',status:'Confirmado'},
 {id:'a2',client:'Bruno Sales',service:'Corte',staff:'Théo',date:d0,time:'10:00',status:'Pendente'},
 {id:'a3',client:'André Lopes',service:'Barba',staff:'Caio',date:d0,time:'14:00',status:'Confirmado'},
 {id:'a4',client:'Felipe Rocha',service:'Corte',staff:'Igor',date:d0,time:'15:00',status:'Confirmado'},
 {id:'a5',client:'Lucas Teles',service:'Acabamento',staff:'Théo',date:d0,time:'16:00',status:'Confirmado'},
 {id:'a6',client:'Renato Dias',service:'Corte',staff:'Igor',date:d0,time:'17:00',status:'Pendente'},
 {id:'a7',client:'Daniel Reis',service:'Corte e barba',staff:'Théo',date:d1,time:'11:00',status:'Pendente'},
 {id:'a8',client:'Pedro Matos',service:'Corte',staff:'Caio',date:d1,time:'09:00',status:'Confirmado'},
];
const real=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const servico=n=>servicos.find(s=>s.nome===n)||servicos[0];
const pessoa=n=>equipe.find(p=>p.curto===n)||equipe[0];

function Semana({data,onData,lista}){return <div className="ag-semana" role="group" aria-label="Escolher o dia">{dias.map(d=><button type="button" key={d} aria-pressed={d===data} aria-label={fmt(d,{weekday:'long',day:'numeric',month:'long'})} className={lista?.some(b=>b.date===d&&b.status!=='Cancelado')?'tem':''} onClick={()=>onData(d)}><span>{fmt(d,{weekday:'short'}).replace('.','')}</span>{fmt(d,{day:'numeric'})}</button>)}</div>}

function Agendar({lista,setLista,verPainel}){
 const [serv,setServ]=useState('Corte'),[prof,setProf]=useState('Caio'),[data,setData]=useState(dias[0]),[hora,setHora]=useState(null),[feito,setFeito]=useState(null);
 const livre=h=>!passou(data,h)&&!isSlotTaken(lista,data,h,prof),s=servico(serv),p=pessoa(prof);
 const escolhida=hora&&livre(hora)?hora:null;
 function confirmar(e){e.preventDefault();const client=String(new FormData(e.currentTarget).get('cliente')).trim();if(!client||!escolhida)return;
  const novo={id:uid(),client,service:serv,staff:prof,date:data,time:escolhida,status:'Pendente'};setLista(l=>[...l,novo]);setFeito(novo);setHora(null)}
 return <>
  <section className="ag-capa"><div><h1>Corte e barba com hora marcada.</h1><p>Escolha o serviço, o profissional e o horário. Você chega e já é atendido.</p><button className="bt" onClick={()=>document.getElementById('ag-reserva').scrollIntoView({behavior:'smooth'})}>Escolher horário</button></div><img src={salao} width="1500" height="1100" alt="Salão da barbearia, com cadeiras de couro preto e espelhos de madeira" fetchpriority="high"/></section>
  <div className="ag-reserva" id="ag-reserva"><div>
   <section><h2>Serviço</h2><div className="ag-servicos" role="group" aria-label="Escolher o serviço">{servicos.map(x=><button type="button" key={x.nome} aria-pressed={x.nome===serv} onClick={()=>{setServ(x.nome);setFeito(null)}}><img src={x.foto} width="640" height="520" alt="" loading="lazy"/><b>{x.nome}</b><small>{x.texto}</small><span>{x.min} min<strong>{real(x.preco)}</strong></span></button>)}</div></section>
   <section><h2>Profissional</h2><div className="ag-equipe" role="group" aria-label="Escolher o profissional">{equipe.map(x=><button type="button" key={x.curto} aria-pressed={x.curto===prof} onClick={()=>{setProf(x.curto);setFeito(null)}}><img src={x.foto} width="560" height="600" alt="" loading="lazy"/><b>{x.nome}</b><small>{x.faz}</small></button>)}</div></section>
   <section><h2>Dia e horário</h2><Semana data={data} onData={d=>{setData(d);setFeito(null)}}/><div className="ag-grade" role="group" aria-label="Escolher o horário">{horas.map(h=><button type="button" key={h} disabled={!livre(h)} aria-pressed={h===escolhida} onClick={()=>{setHora(h);setFeito(null)}}>{h}</button>)}</div></section>
  </div>
  <aside className="ag-resumo" aria-live="polite">{feito
   ?<><span className="ag-ok"><Check size={26}/></span><h2>Pedido enviado, {feito.client.split(' ')[0]}.</h2><p>{feito.service} com {feito.staff}, {fmt(feito.date,{weekday:'long',day:'numeric',month:'long'})} às {feito.time}. A barbearia ainda vai confirmar.</p><button className="bt" onClick={verPainel}>Ver no painel da equipe</button><button className="lk" onClick={()=>setFeito(null)}>Marcar outro horário</button></>
   :<><h2>Seu horário</h2><div className="ag-quem"><img src={p.rosto} width="160" height="160" alt=""/><span><b>{serv}</b><small>com {p.nome}</small></span></div><dl><div><dt>Dia</dt><dd>{maiuscula(fmt(data,{weekday:'long'}))}, {fmt(data,{day:'numeric',month:'short'}).replace('.','')}</dd></div><div><dt>Hora</dt><dd>{escolhida||'A escolher'}</dd></div><div><dt>Duração</dt><dd>{s.min} min</dd></div><div><dt>Valor</dt><dd>{real(s.preco)}</dd></div></dl>
    <form onSubmit={confirmar}><label>Seu nome<input name="cliente" required maxLength={80} autoComplete="off"/></label><button className="bt" disabled={!escolhida}>{escolhida?'Pedir horário':'Escolha um horário'}</button></form></>}</aside></div>
  <section className="ag-casa"><img src={ambiente} width="1500" height="800" alt="Entrada da barbearia, com balcão de madeira e cafeteira" loading="lazy"/><div><h2>A casa</h2><p>Café passado na hora, música baixa e cadeira boa. Um lugar para sair melhor do que entrou.</p><dl><div><dt>Segunda a sábado</dt><dd>9h às 19h</dd></div><div><dt>Domingo</dt><dd>Fechado</dd></div></dl></div></section>
 </>;
}

function Painel({lista,setLista}){
 const [data,setData]=useState(dias[0]),[aberto,setAberto]=useState(null),[foco,setFoco]=useState('Caio'),[busca,setBusca]=useState(''),[filtro,setFiltro]=useState('Todos'),[aviso,setAviso]=useState('');
 const doDia=lista.filter(b=>b.date===data&&b.status!=='Cancelado');
 const todos=lista.filter(b=>(filtro==='Todos'||b.status===filtro)&&normalize(b.client+' '+b.service+' '+b.staff).includes(normalize(busca))).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const mudar=(b,status)=>{setLista(l=>l.map(x=>x.id===b.id?{...x,status}:x));setAviso(status==='Cancelado'?'Horário de '+b.client+' cancelado.':'Horário de '+b.client+' confirmado.')};
 function marcar(e){e.preventDefault();const f=new FormData(e.currentTarget),client=String(f.get('cliente')).trim(),[staff,time]=aberto.split('|');if(!client)return;
  if(isSlotTaken(lista,data,time,staff)){setAviso(staff+' já está com cliente nesse horário.');return}
  setLista(l=>[...l,{id:uid(),client,service:f.get('servico'),staff,date:data,time,status:'Confirmado'}]);setAberto(null);setAviso('Horário marcado.')}
 const troca=d=>{setData(d);setAberto(null);setAviso('')};
 return <>
  <div className="ag-dia"><h1>{maiuscula(fmt(data,{weekday:'long'}))}, {fmt(data,{day:'numeric',month:'long'})}</h1><Semana data={data} onData={troca} lista={lista}/></div>
  <dl className="ag-numeros"><div><dt>Atendimentos</dt><dd>{doDia.length}</dd></div><div><dt>Por confirmar</dt><dd>{doDia.filter(b=>b.status==='Pendente').length}</dd></div><div><dt>Previsto no dia</dt><dd>{real(doDia.reduce((v,b)=>v+servico(b.service).preco,0))}</dd></div><div><dt>Horários livres</dt><dd>{horas.length*equipe.length-doDia.length}</dd></div></dl>
  <p className="ag-aviso" role="status">{aviso}</p>
  <div className="ag-quadro">
   <div className="ag-topo"><span/>{equipe.map(p=><button key={p.curto} aria-pressed={foco===p.curto} onClick={()=>{setFoco(p.curto);setAberto(null)}}><img src={p.rosto} width="160" height="160" alt=""/><span><b>{p.curto}</b><small>{doDia.filter(b=>b.staff===p.curto).length} no dia</small></span></button>)}</div>
   {horas.map(h=><div className="ag-linha" key={h}><time>{h}</time>{equipe.map(p=>{const b=doDia.find(x=>x.time===h&&x.staff===p.curto),k=p.curto+'|'+h;return <div key={k} className={foco===p.curto?'foco':''}>
    {b?<article className={b.status==='Pendente'?'pend':''}><b>{b.client}</b><small>{b.service}</small><span>{b.status==='Pendente'&&<button className="cor" onClick={()=>mudar(b,'Confirmado')} aria-label={'Confirmar '+b.client}>Confirmar</button>}<button onClick={()=>mudar(b,'Cancelado')} aria-label={'Cancelar '+b.client}>Cancelar</button></span></article>
     :aberto===k?<form onSubmit={marcar}><input name="cliente" aria-label="Cliente" placeholder="Nome do cliente" required maxLength={80} autoFocus/><select name="servico" aria-label="Serviço">{servicos.map(s=><option key={s.nome}>{s.nome}</option>)}</select><button className="bt">Marcar</button><button type="button" className="lk" onClick={()=>setAberto(null)}>Fechar</button></form>
     :<button className="ag-livre" onClick={()=>{setAberto(k);setAviso('')}} aria-label={'Marcar com '+p.curto+' às '+h}>Livre</button>}</div>})}</div>)}
  </div>
  <section className="ag-todos"><div><h2>Todos os horários</h2><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Buscar cliente ou serviço" aria-label="Buscar horário"/><select value={filtro} onChange={e=>setFiltro(e.target.value)} aria-label="Situação">{['Todos','Confirmado','Pendente','Cancelado'].map(x=><option key={x}>{x}</option>)}</select></div>
   <ul>{todos.map(b=><li key={b.id} className={b.status==='Cancelado'?'off':''}><img src={pessoa(b.staff).rosto} width="160" height="160" alt={b.staff}/><b>{b.client}</b><span>{b.service}</span><span>{fmt(b.date,{day:'2-digit',month:'2-digit'})}, {b.time}</span><span>{b.status}</span></li>)}</ul>{!todos.length&&<p className="vazio">Nenhum horário encontrado.</p>}</section>
 </>;
}

export default function Agenda(){
 const [lista,setLista,limpar]=useStorage('agenda-v3',seed),[tela,setTela]=useState('agendar'),[vez,setVez]=useState(0);
 const abrir=t=>{setTela(t);window.scrollTo({top:0,behavior:'instant'})};
 return <div className="marca agenda"><DemoBar onReset={()=>{if(confirm('Reiniciar os agendamentos fictícios?')){limpar();setVez(v=>v+1)}}}/>
  <main>
   <header><strong>Lume<small>Barbearia</small></strong><div role="group" aria-label="Escolher a tela">{[['agendar','Site do cliente'],['painel','Painel da equipe']].map(([id,n])=><button key={id} aria-pressed={tela===id} onClick={()=>abrir(id)}>{n}</button>)}</div></header>
   {tela==='agendar'?<Agendar key={'a'+vez} lista={lista} setLista={setLista} verPainel={()=>abrir('painel')}/>:<Painel key={'p'+vez} lista={lista} setLista={setLista}/>}
   <footer>Barbearia, pessoas e horários fictícios. Sistema Next Agenda, criado pela NEX7.</footer>
  </main>
 </div>;
}
