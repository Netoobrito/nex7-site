import React,{useState} from 'react';
import DemoBar from '../components/DemoBar';
import '../styles/marcas/impulso.css';

const etapas=['A fazer','Em andamento','Concluído'];
const tarefas0=[['Revisar proposta',0],['Organizar documentos',0],['Planejar campanha',1],['Atualizar indicadores',1],['Reunião de equipe',2],['Configurar projeto',2]].map(([nome,em],id)=>({id,nome,em}));
const recursos=[['Tarefas','Demandas, responsáveis e prazos à vista.'],['Planejamento','A semana organizada por prioridade.'],['Progresso','O andamento do trabalho da equipe.'],['Automação','Regras que cuidam do que se repete.']];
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
   <header><strong>impulso</strong><nav><button className="lk" onClick={()=>ir('im-recursos')}>Recursos</button><button className="lk" onClick={()=>ir('im-planos')}>Planos</button></nav></header>
   <section className="im-topo"><h1>Seu trabalho em um só lugar.</h1><p>Tarefas, planejamento e processos da equipe, sem ruído.</p><button className="bt" onClick={()=>ir('im-contato')}>Quero experimentar</button></section>
   <section className="im-quadro" aria-label="Exemplo do quadro da semana">{etapas.map((e,i)=><div key={e}><h2>{e}<span>{tarefas.filter(t=>t.em===i).length}</span></h2><ul>{tarefas.filter(t=>t.em===i).map(t=><li key={t.id}><button onClick={()=>setTarefas(l=>l.map(x=>x.id===t.id?{...x,em:(x.em+1)%3}:x))} aria-label={t.nome+': mover para '+etapas[(i+1)%3]}>{t.nome}</button></li>)}</ul></div>)}</section>
   <section className="im-recursos" id="im-recursos">{recursos.map(([n,t])=><article key={n}><h2>{n}</h2><p>{t}</p></article>)}</section>
   <section id="im-planos" className="im-planos">
    <div><h2>Planos</h2><div role="group" aria-label="Cobrança"><button className="lk" aria-pressed={!anual} onClick={()=>setAnual(false)}>Mensal</button><button className="lk" aria-pressed={anual} onClick={()=>setAnual(true)}>Anual</button></div></div>
    <ul>{planos.map(p=><li key={p.nome}><h3>{p.nome}</h3><p className="im-preco"><small>R$</small>{anual?p.ano:p.mes}<small>/mês</small></p><p>{p.itens.map(x=><React.Fragment key={x}>{x}<br/></React.Fragment>)}</p><button className={p.nome==='Pro'?'bt':'lk'} onClick={()=>{setPlano(p.nome);setPronto(false);ir('im-contato')}}>Escolher {p.nome}</button></li>)}</ul>
   </section>
   <section className="im-contato" id="im-contato"><h2>Comece por aqui.</h2>
    <form onSubmit={e=>{e.preventDefault();setPronto(true)}}><label>Nome<input name="nome" required maxLength={100}/></label><label>E-mail<input name="email" type="email" required/></label><label>Plano<select value={plano} onChange={e=>setPlano(e.target.value)}>{planos.map(p=><option key={p.nome}>{p.nome}</option>)}</select></label><button className="bt">Pedir demonstração</button><p role="status">{pronto&&'Pedido do plano '+plano+' simulado. Nenhum cadastro ou cobrança foi feito.'}</p></form>
   </section>
   <footer>Marca fictícia. Página criada pela NEX7.</footer>
  </main>
 </div>;
}
