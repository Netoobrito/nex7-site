import React,{useEffect,useRef,useState} from 'react';
import DemoBar from '../components/DemoBar';
import {uid,normalize} from '../utils/domain';
import balcao from '../assets/fotos/amora-balcao.webp';
import cheesecake from '../assets/fotos/amora-cheesecake.webp';
import chocolate from '../assets/fotos/amora-chocolate.webp';
import morango from '../assets/fotos/amora-morango.webp';
import '../styles/marcas/whatsapp.css';

const ola='Oi! Aqui é da Amora Confeitaria. O que você quer fazer?';
const inicio=[{id:'ola',de:'bot',texto:ola}];
const opcoes=[['1','Ver os bolos'],['2','Consultar pedido'],['3','Horário e entrega'],['4','Falar com atendente']];

const bolos=[['Cheesecake de morango','R$ 128',cheesecake],['Chocolate com baunilha','R$ 145',chocolate],['Torta de morango','R$ 136',morango]];

export default function WhatsApp(){
 const [msgs,setMsgs]=useState(inicio),[texto,setTexto]=useState(''),[passo,setPasso]=useState('menu'),[modo,setModo]=useState('auto'),[intencao,setIntencao]=useState('Menu inicial'),[resp,setResp]=useState('');
 const chat=useRef(null),fim=modo==='fim';
 useEffect(()=>{chat.current?.scrollTo({top:chat.current.scrollHeight,behavior:'smooth'})},[msgs]);
 const diz=(...novas)=>setMsgs(m=>[...m,...novas.map(([de,t])=>({id:uid(),de,texto:t.texto||t,bolos:t.bolos}))]);
 function responder(t){
  const s=normalize(t),vai=(p,i)=>{setPasso(p);if(i)setIntencao(i)};
  if(modo==='fila')return 'Mensagem adicionada à fila. Em instantes alguém responde.';
  if(['menu','inicio','0'].includes(s)){vai('menu','Menu inicial');return ola}
  if(passo==='pedido'){if(s.replace(/\D/g,'')==='1234'){vai('menu','Pedido localizado');return 'Achei! Seu cheesecake está sendo decorado e sai para entrega hoje às 16h.'}return 'Não localizei esse pedido. Para testar, use 1234.'}
  const bolo=bolos.find(b=>s.includes(normalize(b[0])));
  if(bolo){vai('menu','Encomenda: '+bolo[0]);return bolo[0]+' serve 12 pessoas e custa '+bolo[1]+'. Para combinar o dia da entrega, fale com um atendente.'}
  if(s==='1'||/produto|bolo|torta|cardapio|catalogo/.test(s)){vai('menu','Vendo os bolos');return {texto:'Estes são os bolos da semana. Toque em um para encomendar.',bolos:true}}
  if(s==='2'||/pedido|rastrea/.test(s)){vai('pedido','Consulta de pedido');return 'Qual é o número do pedido? Para testar, use 1234.'}
  if(s==='3'||/horario|endereco|contato|entrega/.test(s)){vai('menu','Horário e entrega');return 'Abrimos de terça a domingo, das 9h às 19h. A entrega é no mesmo dia para pedidos feitos até o meio-dia.'}
  if(s==='4'||/humano|atendente|pessoa/.test(s)){setModo('fila');vai('humano','Atendimento humano');return 'Certo, já chamei alguém da loja para você.'}
  return 'Não encontrei essa opção. Escolha uma das opções abaixo.';
 }
 function enviar(t,mostra=t){t=t.trim();if(!t||fim)return;setTexto('');if(modo==='gente'){diz(['cliente',mostra]);return}diz(['cliente',mostra],['bot',responder(t)])}
 function zerar(){setMsgs(inicio);setPasso('menu');setModo('auto');setIntencao('Menu inicial');setTexto('');setResp('')}
 const atalhos=modo!=='auto'?[]:passo==='pedido'?[['1234','Pedido 1234'],['menu','Voltar']]:opcoes;
 return <div className="marca amora"><DemoBar onReset={zerar}/>
  <main>
   <header><strong>amora<small>confeitaria</small></strong><img src={balcao} width="1200" height="800" alt="Balcão da confeitaria com vitrine de doces" fetchpriority="high"/><h1>{{auto:'O robô está atendendo.',fila:'Cliente aguardando você.',gente:'Você está atendendo.',fim:'Conversa encerrada.'}[modo]}</h1></header>
   <section className="zap-chat" aria-label="Conversa do cliente"><div className="zap-quem"><span aria-hidden="true">a</span><b>Amora Confeitaria<small>{modo==='auto'?'Resposta automática':fim?'Encerrado':'Atendente'}</small></b></div>
    <div className="zap-log" ref={chat} role="log" aria-live="polite">{msgs.map((m,i)=><p key={m.id} className={m.de}>{m.de==='gente'&&msgs[i-1]?.de!=='gente'&&<small>Atendente</small>}{m.texto}{m.bolos&&<span className="zap-bolos">{bolos.map(([n,v,f])=><button key={n} disabled={modo!=='auto'} onClick={()=>enviar('Quero o bolo '+n)}><img src={f} width="600" height="600" alt="" onLoad={()=>chat.current?.scrollTo({top:chat.current.scrollHeight})}/><b>{n}</b>{v}</button>)}</span>}</p>)}</div>
    {atalhos.length>0&&<nav aria-label="Opções">{atalhos.map(([v,n])=><button key={v} onClick={()=>enviar(v,n)}>{n}</button>)}</nav>}
    <form onSubmit={e=>{e.preventDefault();enviar(texto)}}><input value={texto} onChange={e=>setTexto(e.target.value)} disabled={fim} placeholder={fim?'Conversa encerrada':'Mensagem do cliente'} aria-label="Mensagem do cliente" maxLength={400}/><button className="lk" disabled={!texto.trim()||fim}>Enviar</button></form>
   </section>
   <aside>
    <dl><div><dt>Contato</dt><dd>Visitante</dd></div><div><dt>Assunto</dt><dd>{intencao}</dd></div><div><dt>Com quem está</dt><dd>{modo==='auto'?'Assistente automático':'Equipe'}</dd></div><div><dt>Mensagens</dt><dd>{msgs.length}</dd></div></dl>
    {modo==='auto'&&<p>Quando o cliente pedir um atendente, você assume por aqui.</p>}
    {modo==='fila'&&<button className="bt" onClick={()=>{setModo('gente');diz(['gente','Oi! Aqui é da loja. Vamos combinar a sua encomenda?'])}}>Assumir atendimento</button>}
    {modo==='gente'&&<form onSubmit={e=>{e.preventDefault();if(!resp.trim())return;diz(['gente',resp.trim()]);setResp('')}}><label>Sua resposta<textarea rows={2} value={resp} onChange={e=>setResp(e.target.value)} maxLength={400}/></label><div><button className="bt" disabled={!resp.trim()}>Responder</button><button type="button" className="lk" onClick={()=>{setModo('fim');setIntencao('Resolvido');diz(['gente','Combinado! Obrigado por escolher a Amora.'])}}>Encerrar conversa</button></div></form>}
    {fim&&<button className="bt" onClick={zerar}>Nova conversa</button>}
   </aside>
   <footer>Confeitaria e pedidos fictícios. Não envia mensagens pelo WhatsApp. Sistema Next Atendimento, criado pela NEX7.</footer>
  </main>
 </div>;
}
