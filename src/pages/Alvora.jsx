import React,{useEffect,useRef,useState} from 'react';
import {ArrowRight,Plus} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import '../styles/marcas/alvora.css';

const fases=[
 {hora:'5h',nome:'Diagnóstico',texto:'Ainda está escuro. Olhamos números, processos e pessoas para entender onde a empresa está.'},
 {hora:'6h',nome:'Plano de ação',texto:'A primeira luz. Definimos poucas prioridades, com responsáveis, prazos e indicadores.'},
 {hora:'7h',nome:'Evolução',texto:'O dia começou. Acompanhamos cada etapa e ajustamos o caminho junto com a sua equipe.'},
];
const servicos=[
 ['Estratégia empresarial','Transformamos objetivos em planos de ação, com prioridades, indicadores e acompanhamento.',['Planejamento anual','Indicadores','Reuniões de acompanhamento']],
 ['Gestão comercial','Estruturamos o processo de vendas, organizamos o funil e melhoramos a gestão das oportunidades.',['Funil de vendas','Metas da equipe','Propostas']],
 ['Eficiência operacional','Mapeamos processos para simplificar o que é complicado e reduzir o retrabalho.',['Mapa de processos','Padronização','Automação']],
];
const duvidas=[
 ['Para quais empresas a Alvora trabalha?','Pequenas e médias empresas de diferentes segmentos.'],
 ['Como funciona o primeiro contato?','Você conta o que precisa e marcamos uma conversa para entender o cenário antes de qualquer proposta.'],
 ['A consultoria é presencial?','Pode ser presencial ou remota, conforme o serviço e a sua disponibilidade.'],
 ['Qual é o investimento?','O escopo e o valor são definidos depois da conversa. Este site é um exemplo e nada é contratado aqui.'],
];
const ir=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});

export default function Alvora(){
 const [t,setT]=useState(0),[aberto,setAberto]=useState(0),[enviado,setEnviado]=useState(false);
 const mexeu=useRef(false);
 useEffect(()=>{ // o sol nasce sozinho até o meio, a não ser que a pessoa mexa antes
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){setT(50);return}
  let id;const t0=performance.now();
  const passo=agora=>{if(mexeu.current)return;const k=Math.min((agora-t0-300)/2600,1);if(k>0)setT(50*(1-(1-k)**3));if(k<1)id=requestAnimationFrame(passo)};
  id=requestAnimationFrame(passo);return()=>cancelAnimationFrame(id);
 },[]);
 const mover=v=>{mexeu.current=true;setT(v)};
 const fase=t<34?0:t<75?1:2,x=t/100;
 return <div className="marca alvora"><DemoBar/>
  <main>
   <section className="ceu" style={{'--aurora':Math.min(x*2,1),'--dia':Math.max(0,x*2-1),'--sol':x}}>
    <div className="ceu-aurora"/><div className="ceu-dia"/><div className="ceu-sol"/>
    <svg className="ceu-serra" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
     <path className="s1" d="M0 190C130 150 210 90 330 120s170 90 300 60 200-130 340-110 190 110 290 100 130-40 180-60V420H0Z"/>
     <path className="s2" d="M0 260c140-30 220-90 360-70s200 90 350 80 230-110 390-90 220 80 340 60V420H0Z"/>
     <path className="s3" d="M0 330c200-70 340-30 520-10s330 40 500-10 280-50 420-20V420H0Z"/>
    </svg>
    <header><strong>alvora</strong><nav>{[['Serviços','servicos'],['Dúvidas','duvidas']].map(([n,id])=><button key={id} onClick={()=>ir(id)}>{n}</button>)}<button className="al-falar" onClick={()=>ir('conversa')}>Agendar conversa</button></nav></header>
    <div className="ceu-texto"><h1>Clareza para a sua empresa crescer.</h1><p>Consultoria para organizar processos, decidir com confiança e crescer com um plano.</p></div>
    <div className="ceu-hora">
     <p aria-live="polite"><b>{fases[fase].nome}</b>{fases[fase].texto}</p>
     <input type="range" min="0" max="100" step="1" value={t} onChange={e=>mover(+e.target.value)} aria-label="Arraste para ver o dia nascer" aria-valuetext={fases[fase].nome}/>
     <div className="ceu-marcos">{fases.map((f,i)=><button key={f.hora} className={fase===i?'ativo':''} onClick={()=>mover(i*50)}>{f.hora}<span>{f.nome}</span></button>)}</div>
    </div>
   </section>

   <section className="al-servicos" id="servicos"><h2>O que fazemos</h2>
    <ul>{servicos.map(([nome,texto,itens],i)=><li key={nome} className={aberto===i?'aberto':''}>
     <button aria-expanded={aberto===i} onClick={()=>setAberto(aberto===i?-1:i)}><span>{nome}</span><Plus size={30} strokeWidth={1.4}/></button>
     <div><div><p>{texto}</p><ul>{itens.map(x=><li key={x}>{x}</li>)}</ul></div></div>
    </li>)}</ul>
   </section>

   <section className="al-duvidas" id="duvidas"><h2>Antes de conversar</h2><dl>{duvidas.map(([p,r])=><div key={p}><dt>{p}</dt><dd>{r}</dd></div>)}</dl></section>

   <section className="al-conversa" id="conversa">
    {enviado?<div className="al-ok" role="status"><h2>Combinado. Até logo!</h2><p>Esta é uma demonstração: nenhuma mensagem foi enviada.</p><button onClick={()=>setEnviado(false)}>Escrever outra</button></div>:
    <form onSubmit={e=>{e.preventDefault();setEnviado(true)}}>
     <p>Olá, eu sou <input name="nome" aria-label="Seu nome" placeholder="seu nome" required maxLength={80}/>. Quero conversar sobre <select name="tema" aria-label="Assunto">{servicos.map(([s])=><option key={s}>{s.toLowerCase()}</option>)}</select> e meu e-mail é <input name="email" type="email" aria-label="Seu e-mail" placeholder="voce@empresa.com" required maxLength={120}/>.</p>
     <button>Agendar conversa <ArrowRight size={20}/></button>
    </form>}
    <footer><strong>alvora</strong><span>Marca fictícia. Site criado pela NEX7.</span></footer>
   </section>
  </main>
 </div>;
}
