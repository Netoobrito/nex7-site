import React,{useEffect,useRef,useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid} from '../utils/domain';
import estrada from '../assets/fotos/rota-estrada.webp';
import galpao from '../assets/fotos/rota-galpao.webp';
import '../styles/marcas/flow.css';

const seed=[{id:'f1',name:'NF-0042.pdf',type:'Nota fiscal',sender:'Metalúrgica Pinho',status:'Concluído',date:'22/12, 08:14'},{id:'f2',name:'coleta-018.pdf',type:'Ordem de coleta',sender:'Central de cargas',status:'Revisão',date:'22/12, 08:31'},{id:'f3',name:'canhoto-3310.pdf',type:'Canhoto de entrega',sender:'Motorista, rota 7',status:'Concluído',date:'22/12, 09:02'}];
const etapas=[['Receber','E-mail ou formulário'],['Conferir','Tipo e anexo'],['Registrar','Carga liberada']];
const tipos=['Nota fiscal','Ordem de coleta','Canhoto de entrega','Contrato de frete','Documento desconhecido'];

export default function Flow(){
 const [hist,setHist,limpar]=useStorage('flow-v2',seed),[etapa,setEtapa]=useState(-1),[parou,setParou]=useState(false),[aviso,setAviso]=useState(''),[filtro,setFiltro]=useState('Todos');
 const tempos=useRef([]),rodando=etapa>=0&&!aviso;
 const parar=()=>tempos.current.forEach(clearTimeout);
 useEffect(()=>parar,[]);
 function rodar(e){e.preventDefault();if(rodando)return;parar();
  const f=new FormData(e.currentTarget),falha=!f.get('anexo')||f.get('tipo')==='Documento desconhecido',doc={id:uid(),name:String(f.get('nome')).trim(),type:f.get('tipo'),sender:String(f.get('origem')).trim(),status:falha?'Revisão':'Concluído',date:new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})};
  const fim=()=>{setHist(l=>[doc,...l]);setParou(falha);setAviso(falha?'Enviado para revisão: tipo não reconhecido ou sem anexo.':'Documento classificado e registrado.')};
  setAviso('');setParou(false);setEtapa(0);
  tempos.current=[setTimeout(()=>setEtapa(1),700),falha?setTimeout(fim,1500):setTimeout(()=>setEtapa(2),1500),falha?0:setTimeout(fim,2200)]}
 const vis=hist.filter(r=>filtro==='Todos'||r.status===filtro);
 return <div className="marca flow"><DemoBar onReset={()=>{if(confirm('Reiniciar histórico fictício?')){parar();limpar();setEtapa(-1);setParou(false);setAviso('')}}}/>
  <section className="fl-capa"><img src={estrada} width="1800" height="800" alt="Caminhão de carga em uma rodovia ao amanhecer" fetchpriority="high"/><strong>Rota Sul<small>Transportes</small></strong><h1>O documento chega, a carga anda.</h1></section>
  <main>
   <ol className={'fl-linha'+(parou?' parou':'')} style={{'--p':Math.max(etapa,0)/2}}>{etapas.map(([n,t],i)=><li key={n} className={etapa>=i?'ok':''} aria-current={etapa===i?'step':undefined}><b>{n}</b><span>{t}</span></li>)}</ol>
   <div className="fl-entrada"><img src={galpao} width="1000" height="1100" alt="Corredor de um galpão com prateleiras de carga" loading="lazy"/><form onSubmit={rodar}><h2>Enviar um documento</h2>
    <label>Documento<input name="nome" defaultValue="NF-0057.pdf" required maxLength={100}/></label>
    <label>Origem<input name="origem" defaultValue="Metalúrgica Pinho" required maxLength={80}/></label>
    <label>Tipo<select name="tipo">{tipos.map(t=><option key={t}>{t}</option>)}</select></label>
    <label className="fl-anexo"><input type="checkbox" name="anexo" defaultChecked/>Com anexo</label>
    <button className="bt" disabled={rodando}>{rodando?'Conferindo...':'Enviar'}</button>
    <p role="status">{aviso}</p>
   </form></div>
   <section><div><h2>Histórico</h2><span role="group" aria-label="Filtrar">{['Todos','Concluído','Revisão'].map(s=><button key={s} className="lk" aria-pressed={filtro===s} onClick={()=>setFiltro(s)}>{s}</button>)}</span></div>
    <ul>{vis.map(r=><li key={r.id}><b>{r.name}</b><span>{r.type}</span><span>{r.sender}</span><span>{r.date}</span>{r.status==='Revisão'?<button className="lk" onClick={()=>setHist(l=>l.map(x=>x.id===r.id?{...x,status:'Concluído'}:x))} aria-label={'Aprovar '+r.name}>Aprovar</button>:<span>Concluído</span>}</li>)}</ul>{!vis.length&&<p className="vazio">Nada por aqui.</p>}
   </section>
   <footer>Transportadora e documentos fictícios. Sistema NextFlow, criado pela NEX7.</footer>
  </main>
 </div>;
}
