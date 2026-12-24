import React,{useEffect,useRef,useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid} from '../utils/domain';
import '../styles/marcas/flow.css';

const seed=[{id:'f1',name:'NF-0042.pdf',type:'Nota fiscal',sender:'Fornecedor exemplo',status:'Concluído',date:'Exemplo'},{id:'f2',name:'pedido-018.pdf',type:'Pedido de compra',sender:'Compras',status:'Revisão',date:'Exemplo'}];
const etapas=[['Receber','E-mail ou formulário'],['Validar','Tipo e anexo'],['Registrar','Controle atualizado']];
const tipos=['Nota fiscal','Pedido de compra','Relatório','Contrato','Documento desconhecido'];

export default function Flow(){
 const [hist,setHist,limpar]=useStorage('flow-v1',seed),[etapa,setEtapa]=useState(-1),[parou,setParou]=useState(false),[aviso,setAviso]=useState(''),[filtro,setFiltro]=useState('Todos');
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
  <main>
   <header><h1>NextFlow</h1><p>Documentos recebidos, validados e registrados sem trabalho manual.</p></header>
   <ol className={'fl-linha'+(parou?' parou':'')} style={{'--p':Math.max(etapa,0)/2}}>{etapas.map(([n,t],i)=><li key={n} className={etapa>=i?'ok':''} aria-current={etapa===i?'step':undefined}><b>{n}</b><span>{t}</span></li>)}</ol>
   <form onSubmit={rodar}>
    <label>Documento<input name="nome" defaultValue="documento-exemplo.pdf" required maxLength={100}/></label>
    <label>Origem<input name="origem" defaultValue="Fornecedor exemplo" required maxLength={80}/></label>
    <label>Tipo<select name="tipo">{tipos.map(t=><option key={t}>{t}</option>)}</select></label>
    <label className="fl-anexo"><input type="checkbox" name="anexo" defaultChecked/>Com anexo</label>
    <button className="bt" disabled={rodando}>{rodando?'Executando...':'Executar'}</button>
    <p role="status">{aviso}</p>
   </form>
   <section><div><h2>Histórico</h2><span role="group" aria-label="Filtrar">{['Todos','Concluído','Revisão'].map(s=><button key={s} className="lk" aria-pressed={filtro===s} onClick={()=>setFiltro(s)}>{s}</button>)}</span></div>
    <ul>{vis.map(r=><li key={r.id}><b>{r.name}</b><span>{r.type}</span><span>{r.sender}</span><span>{r.date}</span>{r.status==='Revisão'?<button className="lk" onClick={()=>setHist(l=>l.map(x=>x.id===r.id?{...x,status:'Concluído'}:x))} aria-label={'Aprovar '+r.name}>Aprovar</button>:<span>Concluído</span>}</li>)}</ul>{!vis.length&&<p className="vazio">Nada por aqui.</p>}
   </section>
  </main>
 </div>;
}
