import React,{useEffect,useRef,useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,replyAgent} from '../utils/domain';
import janela from '../assets/fotos/vale-janela.webp';
import salao from '../assets/fotos/vale-salao.webp';
import '../styles/marcas/assist.css';

const temas=[['Acesso e segurança','Como recuperar meu acesso?'],['Recursos humanos','Como solicitar férias?'],['Compras e financeiro','Como solicitar uma compra?'],['Suporte técnico','Como abrir um chamado de TI?']];

export default function Assist(){
 const [conversa,setConversa]=useState([]),[texto,setTexto]=useState(''),[chamando,setChamando]=useState(false),[aviso,setAviso]=useState('');
 const [chamados,setChamados,limpar]=useStorage('assist-tickets-v1',[]);
 const fim=useRef(null),pedido=useRef(null);
 useEffect(()=>{if(conversa.length)fim.current?.scrollIntoView({behavior:'smooth',block:'end'})},[conversa]);
 useEffect(()=>{if(chamando)pedido.current?.scrollIntoView({behavior:'smooth',block:'center'})},[chamando]);
 const perguntar=p=>{p=p.trim();if(!p)return;setConversa(c=>[...c,{id:uid(),p,...replyAgent(p)}]);setTexto('')};
 function abrir(e){e.preventDefault();const f=new FormData(e.currentTarget),subject=String(f.get('assunto')).trim();if(!subject)return;const id='VA-'+String(Date.now()).slice(-6);
  setChamados(l=>[{id,subject,area:f.get('setor'),priority:f.get('prioridade'),status:'Pendente'},...l]);setChamando(false);setAviso('Chamado '+id+' criado. Nenhuma equipe real foi avisada.')}
 return <div className={'marca assist'+(conversa.length?' falando':'')}><DemoBar onReset={()=>{if(confirm('Reiniciar conversa e chamados fictícios?')){setConversa([]);limpar();setChamando(false);setAviso('')}}}/>
  <div className="as-dupla"><figure><img src={janela} width="1100" height="1500" alt="Porta de madeira aberta para a varanda e o vale" fetchpriority="high"/><img src={salao} width="1100" height="700" alt="" loading="lazy"/></figure>
  <main>
   <header><strong>Hotel Vale Alto</strong>{conversa.length>0&&<button className="lk" onClick={()=>{setConversa([]);setAviso('')}}>Nova conversa</button>}</header>
   {!conversa.length&&<><h1>Como posso ajudar?</h1><p className="as-sub">O assistente de quem trabalha no hotel, a qualquer hora do turno.</p></>}
   <div role="log" aria-live="polite">{conversa.map(m=><article key={m.id}><h2>{m.p}</h2><p>{m.text}</p><small>{m.source}</small></article>)}<div ref={fim} className="as-fim"/></div>
   <form className="as-perg" onSubmit={e=>{e.preventDefault();perguntar(texto)}}><input value={texto} onChange={e=>setTexto(e.target.value)} placeholder="Escreva sua pergunta" aria-label="Sua pergunta" maxLength={500}/><button className="lk" disabled={!texto.trim()}>Enviar</button></form>
   <div className="as-temas">{temas.map(([n,p])=><button key={n} onClick={()=>perguntar(p)}><small>{n}</small>{p}</button>)}</div>
   <section><div><h2>Chamados</h2><button className="lk" aria-expanded={chamando} onClick={()=>setChamando(v=>!v)}>{chamando?'Fechar':'Abrir chamado'}</button></div>
    {chamando&&<form ref={pedido} onSubmit={abrir}><label>Assunto<input name="assunto" required maxLength={120} autoFocus/></label><label>Setor<select name="setor">{['TI','RH','Financeiro','Compras'].map(x=><option key={x}>{x}</option>)}</select></label><label>Prioridade<select name="prioridade">{['Normal','Alta','Baixa'].map(x=><option key={x}>{x}</option>)}</select></label><button className="bt">Criar</button></form>}
    <p role="status">{aviso}</p>
    <ul>{chamados.map(t=><li key={t.id}><span>{t.subject}<small>{t.id}, {t.area}, prioridade {t.priority.toLowerCase()}</small></span><button className="lk" aria-pressed={t.status==='Resolvido'} onClick={()=>setChamados(l=>l.map(x=>x.id===t.id?{...x,status:x.status==='Pendente'?'Resolvido':'Pendente'}:x))}>{t.status==='Pendente'?'Marcar como resolvido':'Resolvido'}</button></li>)}</ul>
    {!chamados.length&&!chamando&&<p>Quando a resposta não bastar, abra um chamado para uma pessoa.</p>}
   </section>
   <footer>Hotel fictício e respostas prontas, sem IA real conectada. Sistema Next Assist, criado pela NEX7.</footer>
  </main></div>
 </div>;
}
