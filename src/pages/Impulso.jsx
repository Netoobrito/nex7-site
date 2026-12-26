import React,{useState} from 'react';
import {ArrowRight,Check} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import equipe from '../assets/fotos/impulso-equipe.webp';
import foco from '../assets/fotos/impulso-foco.webp';
import sala from '../assets/fotos/impulso-sala.webp';
import '../styles/marcas/impulso.css';

const etapas=['A fazer','Em andamento','Concluído'];
const tarefas0=[['Revisar proposta',0],['Organizar documentos',0],['Planejar campanha',1],['Atualizar indicadores',1],['Reunião de abertura',2],['Configurar projeto',2]].map(([nome,em],id)=>({id,nome,em}));
const recursos=[
 ['Cada um sabe o que fazer agora.','As tarefas têm dono e prazo. Quem abre o quadro entende o dia em poucos segundos.',foco,'Pessoa concentrada trabalhando no notebook em um escritório',['Responsável em cada tarefa','Prazos com aviso','Prioridade da semana']],
 ['A gestão enxerga o todo.','O andamento aparece sozinho, sem planilha paralela e sem reunião para perguntar como está.',sala,'Sala de trabalho vista de cima, ao lado de uma janela grande',['Progresso por projeto','Relatório pronto na sexta','Regras para o que se repete']],
];
const planos=[
 {nome:'Essencial',mes:39,ano:31,itens:['Gestão de tarefas','Calendário','1 equipe']},
 {nome:'Pro',mes:89,ano:71,itens:['Tudo do Essencial','Relatórios e automações','Até 5 equipes']},
 {nome:'Empresa',mes:179,ano:143,itens:['Tudo do Pro','Equipes ilimitadas','Suporte prioritário']},
];
const ir=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});

export default function Impulso(){
 const [tarefas,setTarefas]=useState(tarefas0),[anual,setAnual]=useState(false),[plano,setPlano]=useState('Pro'),[pronto,setPronto]=useState(false);
 return <div className="marca impulso"><DemoBar/>
  <main>
   <header><strong>impulso</strong><nav aria-label="Menu do Impulso"><button className="lk" onClick={()=>ir('im-recursos')}>Recursos</button><button className="lk" onClick={()=>ir('im-planos')}>Planos</button><button className="bt" onClick={()=>ir('im-contato')}>Experimentar</button></nav></header>
   <section className="im-topo"><h1>O trabalho da equipe em um só lugar.</h1><div><p>Tarefas, planejamento e processos, sem ruído e sem planilha perdida.</p><button className="bt" onClick={()=>ir('im-contato')}>Quero experimentar <ArrowRight size={18}/></button></div></section>
   <div className="im-cena"><img src={equipe} width="1800" height="1000" alt="Duas pessoas organizando a semana de trabalho em um notebook" fetchpriority="high"/>
    <section className="im-quadro" aria-label="Exemplo do quadro da semana"><p>Toque em uma tarefa para avançar</p><div>{etapas.map((e,i)=><div key={e}><h2>{e}<span>{tarefas.filter(t=>t.em===i).length}</span></h2><ul>{tarefas.filter(t=>t.em===i).map(t=><li key={t.id}><button onClick={()=>setTarefas(l=>l.map(x=>x.id===t.id?{...x,em:(x.em+1)%3}:x))} aria-label={t.nome+': mover para '+etapas[(i+1)%3]}>{t.nome}</button></li>)}</ul></div>)}</div></section></div>
   <section className="im-recursos" id="im-recursos">{recursos.map(([n,t,f,alt,l])=><article key={n}><img src={f} width="1100" height="900" alt={alt} loading="lazy"/><div><h2>{n}</h2><p>{t}</p><ul>{l.map(x=><li key={x}><Check size={18}/>{x}</li>)}</ul></div></article>)}</section>
   <section id="im-planos" className="im-planos">
    <div><h2>Planos simples</h2><div role="group" aria-label="Cobrança"><button aria-pressed={!anual} onClick={()=>setAnual(false)}>Mensal</button><button aria-pressed={anual} onClick={()=>setAnual(true)}>Anual, 20% menos</button></div></div>
    <ul>{planos.map(p=><li key={p.nome} className={p.nome==='Pro'?'pro':''}><h3>{p.nome}</h3><p className="im-preco"><small>R$</small>{anual?p.ano:p.mes}<small>/mês</small></p><p>{p.itens.map(x=><React.Fragment key={x}>{x}<br/></React.Fragment>)}</p><button className="bt" onClick={()=>{setPlano(p.nome);setPronto(false);ir('im-contato')}}>Escolher {p.nome}</button></li>)}</ul>
   </section>
   <section className="im-contato" id="im-contato"><h2>Comece por aqui.</h2>
    <form onSubmit={e=>{e.preventDefault();setPronto(true)}}><label>Nome<input name="nome" required maxLength={100}/></label><label>E-mail<input name="email" type="email" required/></label><label>Plano<select value={plano} onChange={e=>setPlano(e.target.value)}>{planos.map(p=><option key={p.nome}>{p.nome}</option>)}</select></label><button className="bt">Pedir demonstração</button><p role="status">{pronto&&'Pedido do plano '+plano+' simulado. Nenhum cadastro ou cobrança foi feito.'}</p></form>
   </section>
   <footer><strong>impulso</strong><p>Marca, planos e valores fictícios. Página criada pela NEX7.</p></footer>
  </main>
 </div>;
}
