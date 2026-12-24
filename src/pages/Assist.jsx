import React,{useEffect,useRef,useState} from 'react';
import {ArrowUp,X} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,replyAgent} from '../utils/domain';
import '../styles/marcas/assist.css';

const temas=[['Perdi meu acesso','Como recuperar meu acesso?'],['Quero tirar férias','Como solicitar férias?'],['Preciso comprar algo','Como solicitar uma compra?'],['Meu computador travou','Meu computador deu erro, como abrir um chamado?']];
const setores=['TI','RH','Financeiro','Compras'];

export default function Assist(){
 const [conversa,setConversa]=useState([]),[texto,setTexto]=useState(''),[pensando,setPensando]=useState(false);
 const [chamados,setChamados,limpar]=useStorage('assist-chamados',[]),[painel,setPainel]=useState(false),[aviso,setAviso]=useState('');
 const espera=useRef(0),fim=useRef(null);
 useEffect(()=>()=>clearTimeout(espera.current),[]);
 useEffect(()=>{if(conversa.length)fim.current?.scrollIntoView({behavior:'smooth',block:'end'})},[conversa,pensando]);
 useEffect(()=>{if(!painel)return;const f=e=>{if(e.key==='Escape')setPainel(false)};addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[painel]);
 function perguntar(p){p=p.trim();if(!p||pensando)return;setTexto('');setPensando(true);setConversa(c=>[...c,{id:uid(),p}]);
  espera.current=setTimeout(()=>{setConversa(c=>c.map((x,i)=>i===c.length-1?{...x,r:replyAgent(p)}:x));setPensando(false)},1100)}
 function abrir(e){e.preventDefault();const f=new FormData(e.currentTarget),id='N7-'+String(Date.now()).slice(-5);setChamados(l=>[{id,assunto:String(f.get('assunto')).trim(),setor:f.get('setor'),ok:false},...l]);setAviso('Chamado '+id+' aberto. É só um exemplo, ninguém foi avisado.');e.currentTarget.reset()}
 const zerar=()=>{clearTimeout(espera.current);setConversa([]);setPensando(false);setTexto('')};
 const abertos=chamados.filter(c=>!c.ok).length;
 return <div className={'marca assist'+(conversa.length?' falando':'')}>
  <div className="as-luz" aria-hidden="true"><i/><i/><i/></div>
  <DemoBar onReset={()=>{if(confirm('Reiniciar a conversa e os chamados de exemplo?')){zerar();limpar();setAviso('')}}}/>
  <header><button onClick={zerar} aria-label="Começar uma conversa nova">next assist</button><button onClick={()=>{setPainel(true);setAviso('')}}>Chamados{abertos>0&&<b>{abertos}</b>}</button></header>
  <main>
   <div className={'as-orbe'+(pensando?' pensando':'')} aria-hidden="true"><i/><i/><i/></div>
   {!conversa.length&&<h1>Oi. O que está te atrapalhando hoje?</h1>}
   <div className="as-conversa" role="log" aria-live="polite">{conversa.map(({id,p,r})=><article key={id}><h2>{p}</h2>{r?<><p>{r.text.split(' ').map((w,i)=><span key={i} style={{'--i':i}}>{w} </span>)}</p><footer><span>{r.source}</span><button onClick={()=>{setPainel(true);setAviso('')}}>Não resolveu, abrir chamado</button></footer></>:<p className="as-pensa">Procurando na base...</p>}</article>)}<div ref={fim}/></div>
  </main>
  <div className="as-base">
   <div className="as-temas">{temas.map(([n,p])=><button key={n} onClick={()=>perguntar(p)} disabled={pensando}>{n}</button>)}</div>
   <form onSubmit={e=>{e.preventDefault();perguntar(texto)}}><input value={texto} onChange={e=>setTexto(e.target.value)} placeholder="Escreva do seu jeito" aria-label="Sua pergunta" maxLength={300}/><button aria-label="Perguntar" disabled={!texto.trim()||pensando}><ArrowUp size={24}/></button></form>
   <small>Exemplo com respostas prontas. Nenhuma IA real está conectada.</small>
  </div>
  {painel&&<div className="as-fundo" onClick={e=>{if(e.target===e.currentTarget)setPainel(false)}}><aside role="dialog" aria-modal="true" aria-label="Chamados">
   <button className="as-x" aria-label="Fechar" onClick={()=>setPainel(false)}><X/></button>
   <h2>Pedir ajuda a uma pessoa</h2>
   <form onSubmit={abrir}><input name="assunto" aria-label="Assunto" placeholder="O que aconteceu?" required maxLength={90} autoFocus/><fieldset><legend>Para qual setor?</legend>{setores.map((s,i)=><label key={s}><input type="radio" name="setor" value={s} defaultChecked={!i}/><span>{s}</span></label>)}</fieldset><button>Abrir chamado</button><p role="status">{aviso}</p></form>
   <ul>{chamados.map(c=><li key={c.id}><button aria-pressed={c.ok} aria-label={(c.ok?'Reabrir ':'Marcar como resolvido: ')+c.assunto} onClick={()=>setChamados(l=>l.map(x=>x.id===c.id?{...x,ok:!x.ok}:x))}><i/><span>{c.assunto}<small>{c.id}, {c.setor}, {c.ok?'resolvido':'em aberto'}</small></span></button></li>)}</ul>
  </aside></div>}
 </div>;
}
