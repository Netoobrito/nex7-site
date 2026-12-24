import React,{useState} from 'react';
import DemoBar from '../components/DemoBar';
import '../styles/marcas/alvora.css';

const servicos=[
 ['Estratégia empresarial','Transforme objetivos em planos de ação, com prioridades, indicadores e acompanhamento.'],
 ['Gestão comercial','Estruture processos comerciais, organize seu funil e melhore a gestão das oportunidades.'],
 ['Eficiência operacional','Mapeie processos e identifique oportunidades de simplificação e redução de retrabalho.'],
];
const duvidas=[
 ['Para quais empresas a Alvora trabalha?','Pequenas e médias empresas de diferentes segmentos.'],
 ['Como funciona o primeiro contato?','Você apresenta sua necessidade e marcamos uma conversa para entender o cenário antes de elaborar a proposta.'],
 ['A consultoria é presencial?','Pode ser presencial ou remota, conforme o serviço e a disponibilidade da empresa.'],
 ['Qual é o investimento?','O escopo e o valor são definidos após a conversa. Nenhum serviço é contratado nesta demonstração.'],
];
const ir=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});

export default function Alvora(){
 const [enviado,setEnviado]=useState(false);
 return <div className="marca alvora"><DemoBar/>
  <main>
   <header><strong>alvora</strong><nav>{[['Serviços','al-servicos'],['Sobre','al-sobre'],['Dúvidas','al-duvidas']].map(([n,id])=><button key={id} className="lk" onClick={()=>ir(id)}>{n}</button>)}</nav></header>
   <section className="al-topo">
    <h1>Cresça com clareza e estratégia.</h1>
    <div><p>Ajudamos empresas a organizar processos, decidir com confiança e construir um crescimento sustentável.</p><button className="bt" onClick={()=>ir('al-contato')}>Agendar conversa</button></div>
   </section>
   <figure className="al-curva"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 188C230 186 300 160 480 128S780 60 1000 8"/></svg><figcaption><span>Diagnóstico</span><span>Plano de ação</span><span>Evolução</span></figcaption></figure>
   <section className="al-servicos" id="al-servicos">{servicos.map(([n,t])=><article key={n}><h2>{n}</h2><p>{t}</p></article>)}</section>
   <section className="al-sobre" id="al-sobre"><h2>Próximos de quem faz o negócio acontecer.</h2><p>Começamos por um diagnóstico da realidade da empresa, montamos um plano personalizado e acompanhamos cada etapa.</p></section>
   <section className="al-dupla" id="al-duvidas"><h2>Dúvidas</h2><div>{duvidas.map(([p,r])=><details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div></section>
   <section className="al-dupla" id="al-contato"><h2>Vamos conversar</h2>
    <form onSubmit={e=>{e.preventDefault();setEnviado(true)}}>
     <label>Nome<input name="nome" required maxLength={100}/></label><label>E-mail<input name="email" type="email" required/></label>
     <label>Interesse<select name="interesse">{servicos.map(([n])=><option key={n}>{n}</option>)}</select></label><label>Como podemos ajudar?<textarea name="mensagem" rows={2} required maxLength={500}/></label>
     <button className="bt">Enviar</button><p role="status">{enviado&&'Solicitação simulada. Nenhuma mensagem foi enviada.'}</p>
    </form></section>
   <footer>Marca fictícia. Site criado pela NEX7.</footer>
  </main>
 </div>;
}
