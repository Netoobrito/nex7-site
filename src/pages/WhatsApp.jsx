import React,{useEffect,useRef,useState} from 'react';
import DemoBar from '../components/DemoBar';
import {uid,normalize} from '../utils/domain';
import '../styles/marcas/whatsapp.css';

const ola='Olá! Bem-vindo(a) à Empresa Exemplo. Como posso ajudar?';
const inicio=[{id:'ola',de:'bot',texto:ola}];
const opcoes=[['1','Produtos e serviços'],['2','Consultar pedido'],['3','Horário e contato'],['4','Falar com atendente']];

export default function WhatsApp(){
 const [msgs,setMsgs]=useState(inicio),[texto,setTexto]=useState(''),[passo,setPasso]=useState('menu'),[modo,setModo]=useState('auto'),[intencao,setIntencao]=useState('Menu inicial'),[resp,setResp]=useState('');
 const chat=useRef(null),fim=modo==='fim';
 useEffect(()=>{chat.current?.scrollTo({top:chat.current.scrollHeight,behavior:'smooth'})},[msgs]);
 const diz=(...novas)=>setMsgs(m=>[...m,...novas.map(([de,t])=>({id:uid(),de,texto:t}))]);
 function responder(t){
  const s=normalize(t),vai=(p,i)=>{setPasso(p);if(i)setIntencao(i)};
  if(modo==='fila')return 'Mensagem adicionada à fila. Em instantes alguém responde.';
  if(['menu','inicio','0'].includes(s)){vai('menu','Menu inicial');return ola}
  if(passo==='pedido'){if(s.replace(/\D/g,'')==='1234'){vai('menu','Pedido localizado');return 'Pedido 1234 localizado. Está em preparação e segue para a separação.'}return 'Não localizei esse pedido. Para testar, use 1234.'}
  if(s==='1'||/produto|servico|catalogo/.test(s)){vai('menu','Produtos e serviços');return 'Trabalhamos com consultoria, serviços personalizados e suporte técnico. Para um orçamento, fale com um atendente.'}
  if(s==='2'||/pedido|rastrea/.test(s)){vai('pedido','Consulta de pedido');return 'Qual é o número do pedido? Para testar, use 1234.'}
  if(s==='3'||/horario|endereco|contato/.test(s)){vai('menu','Informações gerais');return 'Atendemos de segunda a sexta, das 8h às 18h.'}
  if(s==='4'||/humano|atendente|pessoa/.test(s)){setModo('fila');vai('humano','Atendimento humano');return 'Certo, encaminhei sua conversa para a equipe.'}
  return 'Não encontrei essa opção. Escolha uma das opções abaixo.';
 }
 function enviar(t,mostra=t){t=t.trim();if(!t||fim)return;setTexto('');if(modo==='gente'){diz(['cliente',mostra]);return}diz(['cliente',mostra],['bot',responder(t)])}
 function zerar(){setMsgs(inicio);setPasso('menu');setModo('auto');setIntencao('Menu inicial');setTexto('');setResp('')}
 const atalhos=modo!=='auto'?[]:passo==='pedido'?[['1234','Pedido 1234'],['menu','Voltar']]:opcoes;
 return <div className="marca zap"><DemoBar onReset={zerar}/>
  <main>
   <header><strong>Next Atendimento</strong><h1>{{auto:'O robô está atendendo.',fila:'Cliente aguardando você.',gente:'Você está atendendo.',fim:'Conversa encerrada.'}[modo]}</h1></header>
   <section className="zap-chat" aria-label="Conversa do cliente">
    <div ref={chat} role="log" aria-live="polite">{msgs.map((m,i)=><p key={m.id} className={m.de}>{m.de==='gente'&&msgs[i-1]?.de!=='gente'&&<small>Atendente</small>}{m.texto}</p>)}</div>
    {atalhos.length>0&&<nav aria-label="Opções">{atalhos.map(([v,n])=><button key={v} onClick={()=>enviar(v,n)}>{n}</button>)}</nav>}
    <form onSubmit={e=>{e.preventDefault();enviar(texto)}}><input value={texto} onChange={e=>setTexto(e.target.value)} disabled={fim} placeholder={fim?'Conversa encerrada':'Mensagem do cliente'} aria-label="Mensagem do cliente" maxLength={400}/><button className="lk" disabled={!texto.trim()||fim}>Enviar</button></form>
   </section>
   <aside>
    <dl><div><dt>Contato</dt><dd>Visitante</dd></div><div><dt>Assunto</dt><dd>{intencao}</dd></div><div><dt>Com quem está</dt><dd>{modo==='auto'?'Assistente automático':'Equipe'}</dd></div><div><dt>Mensagens</dt><dd>{msgs.length}</dd></div></dl>
    {modo==='auto'&&<p>Quando o cliente pedir um atendente, você assume por aqui.</p>}
    {modo==='fila'&&<button className="bt" onClick={()=>{setModo('gente');diz(['gente','Olá! Aqui é da equipe. Como posso ajudar?'])}}>Assumir atendimento</button>}
    {modo==='gente'&&<form onSubmit={e=>{e.preventDefault();if(!resp.trim())return;diz(['gente',resp.trim()]);setResp('')}}><label>Sua resposta<textarea rows={2} value={resp} onChange={e=>setResp(e.target.value)} maxLength={400}/></label><div><button className="bt" disabled={!resp.trim()}>Responder</button><button type="button" className="lk" onClick={()=>{setModo('fim');setIntencao('Resolvido');diz(['gente','Atendimento encerrado. Obrigado pelo contato!'])}}>Encerrar conversa</button></div></form>}
    {fim&&<button className="bt" onClick={zerar}>Nova conversa</button>}
   </aside>
   <footer>Simulação. Não acessa nem envia mensagens pelo WhatsApp.</footer>
  </main>
 </div>;
}
