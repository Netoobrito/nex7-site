import React,{useState} from 'react';
import {ArrowRight} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import '../styles/marcas/impulso.css';

const colunas=['Parado','Andando','Entregue'];
const inicio=[['Revisar proposta',0],['Planejar campanha',1],['Organizar documentos',0],['Atualizar indicadores',1],['Reunião de equipe',2]].map(([nome,em],id)=>({id,nome,em}));
const recursos=[
 ['Tarefas','Quem faz, o que faz e até quando.'],
 ['Semana','O planejamento inteiro numa tela só.'],
 ['Progresso','Dá para ver o time avançando.'],
 ['Automação','O repetitivo anda sozinho.'],
];
const planos=[
 {nome:'Essencial',mes:39,ano:31,itens:['Tarefas','Calendário','1 equipe']},
 {nome:'Pro',mes:89,ano:71,itens:['Tudo do Essencial','Relatórios','Automações','Até 5 equipes']},
 {nome:'Empresa',mes:179,ano:143,itens:['Tudo do Pro','Equipes ilimitadas','Suporte prioritário']},
];
const ir=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});

export default function Impulso(){
 const [tarefas,setTarefas]=useState(inicio),[anual,setAnual]=useState(false),[plano,setPlano]=useState('Pro'),[pronto,setPronto]=useState(false);
 const entregues=tarefas.filter(t=>t.em===2).length,tudo=entregues===tarefas.length;
 const empurrar=id=>setTarefas(l=>l.map(t=>t.id===id?{...t,em:Math.min(t.em+1,2)}:t));
 return <div className="marca impulso"><DemoBar/>
  <main>
   <section className="im-topo">
    <header><strong>impulso</strong><nav><button onClick={()=>ir('im-recursos')}>Recursos</button><button onClick={()=>ir('im-planos')}>Planos</button><button className="im-preto" onClick={()=>ir('im-teste')}>Testar</button></nav></header>
    <h1><span>Empurre</span><span>o trabalho</span><span>pra frente</span></h1>
    <div className="im-pista">
     <div className="im-placar"><p>{tudo?'Tudo entregue!':'Clique numa tarefa e dê um empurrão.'}</p><div role="status" aria-label={entregues+' de '+tarefas.length+' entregues'}>{tarefas.map((t,i)=><i key={t.id} className={i<entregues?'cheio':''}/>)}<b>{entregues}/{tarefas.length}</b></div>{tudo&&<button onClick={()=>setTarefas(inicio)}>De novo</button>}</div>
     <div className="im-colunas" aria-hidden="true">{colunas.map(c=><span key={c}>{c}</span>)}</div>
     <ul>{tarefas.map(t=><li key={t.id} style={{'--em':t.em}}><button disabled={t.em===2} onClick={()=>empurrar(t.id)} aria-label={t.nome+', '+colunas[t.em]+(t.em<2?'. Empurrar':'')}><span>{t.nome}</span>{t.em<2&&<ArrowRight size={22} strokeWidth={3}/>}</button></li>)}</ul>
    </div>
   </section>

   <div className="im-faixa" aria-hidden="true"><div>{[0,1].map(k=><span key={k}>menos reunião / mais entrega / menos planilha / mais ritmo / </span>)}</div></div>

   <section className="im-recursos" id="im-recursos"><h2>Quatro peças. Nenhuma sobrando.</h2><ul>{recursos.map(([n,t])=><li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ul></section>

   <section className="im-planos" id="im-planos">
    <div className="im-planos-topo"><h2>Escolha a velocidade</h2><div className="im-chave" role="group" aria-label="Cobrança">{[['Mensal',false],['Anual, 20% menos',true]].map(([n,v])=><button key={n} aria-pressed={anual===v} onClick={()=>setAnual(v)}>{n}</button>)}</div></div>
    <ul>{planos.map((p,i)=><li key={p.nome} style={{'--v':i}}><button onClick={()=>{setPlano(p.nome);setPronto(false);ir('im-teste')}}><h3>{p.nome}</h3><span>{p.itens.join(', ')}</span><strong><small>R$</small>{anual?p.ano:p.mes}<small>/mês</small></strong><ArrowRight size={34} strokeWidth={3}/></button></li>)}</ul>
   </section>

   <section className="im-teste" id="im-teste"><h2>Bora testar?</h2>
    <form onSubmit={e=>{e.preventDefault();setPronto(true)}}>
     <label>Nome<input name="nome" required maxLength={80}/></label>
     <label>E-mail<input name="email" type="email" required maxLength={120}/></label>
     <fieldset><legend>Plano</legend>{planos.map(p=><label key={p.nome}><input type="radio" name="plano" checked={plano===p.nome} onChange={()=>setPlano(p.nome)}/><span>{p.nome}</span></label>)}</fieldset>
     <button>Dar o primeiro empurrão <ArrowRight size={24} strokeWidth={3}/></button>
     {pronto&&<p role="status">Pedido do plano {plano} simulado. Nenhum cadastro ou cobrança foi feito.</p>}
    </form>
   </section>
   <footer className="im-rodape"><strong>impulso</strong><span>Marca fictícia. Página criada pela NEX7.</span></footer>
  </main>
 </div>;
}
