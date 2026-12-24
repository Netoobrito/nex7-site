import React,{useEffect,useRef,useState} from 'react';
import {ArrowLeft,CheckCheck,Phone,Send} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import {uid,normalize} from '../utils/domain';
import '../styles/marcas/atendimento.css';

const cardapio=[['Brasa Clássico',28],['Brasa Duplo',36],['Batata rústica',18],['Limonada',12]];
const ola='Oi! 👋 Aqui é a Brasa Burger. O que vai ser?\n\n1. Ver o cardápio\n2. Acompanhar pedido\n3. Horário e endereço\n4. Falar com uma pessoa';
const inicio=[{id:'ola',de:'bot',texto:ola}];
const rs=n=>'R$ '+n;
function Burger(){return <svg className="wa-burger" viewBox="0 0 320 270" aria-hidden="true"><path d="M28 112C28 46 88 12 160 12s132 34 132 100Z" fill="#f2a03d"/><path d="M160 12c72 0 132 34 132 100h-46C246 62 214 24 160 12Z" fill="#d9822b"/><g fill="#fff1cf"><ellipse cx="104" cy="60" rx="10" ry="6" transform="rotate(-24 104 60)"/><ellipse cx="156" cy="42" rx="10" ry="6"/><ellipse cx="206" cy="66" rx="10" ry="6" transform="rotate(20 206 66)"/><ellipse cx="146" cy="82" rx="10" ry="6" transform="rotate(8 146 82)"/></g><path d="M16 118h288c10 22-14 34-30 20-14 20-38 20-50 0-14 20-40 20-52 0-14 20-40 20-52 0-14 20-40 20-52 0-18 16-60 4-52-20Z" fill="#8ed04b"/><path d="M34 146h252l-46 26-22-10-34 34-38-34-112-2Z" fill="#ffd23f"/><rect x="24" y="164" width="272" height="42" rx="20" fill="#6b2f1a"/><path d="M160 164h116c26 0 26 42 0 42H200c22-8 10-34-40-42Z" fill="#4d1f10"/><path d="M30 212h260v14c0 20-14 32-34 32H64c-20 0-34-12-34-32Z" fill="#f2a03d"/><path d="M220 212h70v14c0 20-14 32-34 32h-60c18-8 26-24 24-46Z" fill="#d9822b"/></svg>}

export default function WhatsApp(){
 const [msgs,setMsgs]=useState(inicio),[texto,setTexto]=useState(''),[passo,setPasso]=useState('menu'),[itens,setItens]=useState([]),[fila,setFila]=useState('bot'),[resp,setResp]=useState(''),[digita,setDigita]=useState(false);
 const chat=useRef(null),tempo=useRef(0);
 useEffect(()=>()=>clearTimeout(tempo.current),[]);
 useEffect(()=>{chat.current?.scrollTo({top:chat.current.scrollHeight,behavior:'smooth'})},[msgs,digita]);
 const total=itens.reduce((a,i)=>a+i[1],0),fim=fila==='fim';
 const diz=(de,t)=>setMsgs(m=>[...m,{id:uid(),de,texto:t}]);
 function responder(t){
  const s=normalize(t);
  if(fila!=='bot')return fila==='gente'?null:'Já já uma pessoa te responde por aqui.';
  if(/^(0|menu|inicio|oi|ola)$/.test(s)){setPasso('menu');return ola}
  if(passo==='cardapio'){
   const it=cardapio.find(([n],i)=>s===String(i+1)||normalize(n)===s);
   if(it){setItens(l=>[...l,it]);return 'Anotado: '+it[0]+'.\nMais alguma coisa? Se for só isso, digite fechar.'}
   if(/fechar|so isso|pronto/.test(s)){if(!itens.length)return 'Seu pedido ainda está vazio. Escolha um item de 1 a 4.';setPasso('menu');return 'Pedido 1234 fechado, total de '+rs(total)+'. Já foi para a chapa! 🔥\nPara acompanhar, digite 2.'}
   if(!/humano|atendente|pessoa/.test(s))return 'Escolha um item de 1 a 4 ou digite fechar.';
  }
  if(passo==='pedido'){if(s.replace(/\D/g,'')==='1234'){setPasso('menu');return 'Achei! O pedido 1234 está na chapa e sai em 12 minutos.'}return 'Não achei esse número. Para testar, use 1234. Para voltar, digite menu.'}
  if(s==='1'||/cardapio|lanche|burger|pedir/.test(s)){setPasso('cardapio');return 'Saindo do forno:\n\n'+cardapio.map(([n,p],i)=>(i+1)+'. '+n+', '+rs(p)).join('\n')+'\n\nToque no que você quer.'}
  if(s==='2'||/pedido|rastrea/.test(s)){setPasso('pedido');return 'Qual é o número do pedido? Para testar, use 1234.'}
  if(s==='3'||/horario|endereco|onde/.test(s))return 'De terça a domingo, das 18h às 23h30, na Rua do Exemplo, 100.';
  if(s==='4'||/humano|atendente|pessoa/.test(s)){setFila('espera');return 'Combinado! Chamei alguém da equipe. (No exemplo, essa pessoa é você, ali no balcão.)'}
  return 'Essa eu não entendi. Escolha de 1 a 4.';
 }
 function enviar(t,mostra=t){t=t.trim();if(!t||fim||digita)return;diz('cliente',mostra);setTexto('');const r=responder(t);if(!r)return;setDigita(true);tempo.current=setTimeout(()=>{setDigita(false);diz('bot',r)},700)}
 function zerar(){clearTimeout(tempo.current);setDigita(false);setMsgs(inicio);setPasso('menu');setItens([]);setFila('bot');setTexto('');setResp('')}
 const atalhos=fila!=='bot'?[]:passo==='cardapio'?[...cardapio.map(([n],i)=>[String(i+1),n]),...(itens.length?[['fechar','Fechar pedido']]:[])]:passo==='pedido'?[['1234','Pedido 1234'],['menu','Voltar']]:[['1','Cardápio'],['2','Meu pedido'],['3','Horário'],['4','Falar com alguém']];
 return <div className="marca atend"><DemoBar onReset={zerar}/>
  <main>
   <section className="wa-lado"><h1>O balcão que nunca fecha</h1><p>O robô atende, anota o pedido e chama uma pessoa quando precisa.</p><Burger/></section>
   <section className="wa-cel" aria-label="Conversa com a lanchonete">
    <header><ArrowLeft size={20}/><span aria-hidden="true">B</span><div><strong>Brasa Burger</strong><small>{digita?'digitando...':fila==='gente'?'atendente na conversa':'online'}</small></div><Phone size={19}/></header>
    <div className="wa-msgs" ref={chat} role="log" aria-live="polite">{msgs.map(m=><p key={m.id} className={m.de}>{m.de==='gente'&&<b>Atendente</b>}{m.texto}{m.de==='cliente'&&<CheckCheck size={16}/>}</p>)}{digita&&<p className="bot wa-dig" aria-label="Digitando"><i/><i/><i/></p>}</div>
    {atalhos.length>0&&<div className="wa-atalhos">{atalhos.map(([v,n])=><button key={v} onClick={()=>enviar(v,n)} disabled={digita}>{n}</button>)}</div>}
    <form onSubmit={e=>{e.preventDefault();enviar(texto)}}><input value={texto} onChange={e=>setTexto(e.target.value)} disabled={fim} placeholder={fim?'Conversa encerrada':'Mensagem'} aria-label="Mensagem do cliente" maxLength={200}/><button aria-label="Enviar" disabled={!texto.trim()||fim||digita}><Send size={20}/></button></form>
   </section>
   <section className="wa-comanda" aria-label="Balcão da lanchonete">
    <h2>Comanda</h2><p className="wa-quem">{{bot:'Robô atendendo',espera:'Cliente esperando você',gente:'Você está atendendo',fim:'Conversa encerrada'}[fila]}</p>
    <ul>{itens.map(([n,p],i)=><li key={i}><span>{n}</span><span>{rs(p)}</span></li>)}</ul>
    {itens.length?<p className="wa-total"><span>Total</span><span>{rs(total)}</span></p>:<p className="wa-vazio">Os itens aparecem aqui quando o cliente pede.</p>}
    {fila==='espera'&&<button className="wa-assumir" onClick={()=>{setFila('gente');diz('gente','Oi! Assumi a conversa. Como posso ajudar?')}}>Assumir a conversa</button>}
    {fila==='gente'&&<form onSubmit={e=>{e.preventDefault();if(!resp.trim())return;diz('gente',resp.trim());setResp('')}}><textarea rows={2} value={resp} onChange={e=>setResp(e.target.value)} placeholder="Responder ao cliente" aria-label="Responder ao cliente" maxLength={300}/><button className="wa-assumir" disabled={!resp.trim()}>Responder</button><button type="button" className="wa-encerrar" onClick={()=>{setFila('fim');diz('gente','Obrigado pelo contato. Até a próxima!')}}>Encerrar conversa</button></form>}
    {fim&&<button className="wa-assumir" onClick={zerar}>Próximo cliente</button>}
    <small>Exemplo sem ligação com o WhatsApp real.</small>
   </section>
  </main>
 </div>;
}
