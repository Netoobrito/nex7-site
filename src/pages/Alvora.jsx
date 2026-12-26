import React,{useState} from 'react';
import {ArrowRight} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import reuniao from '../assets/fotos/alvora-reuniao.webp';
import apresentacao from '../assets/fotos/alvora-apresentacao.webp';
import estrategia from '../assets/fotos/alvora-estrategia.webp';
import comercial from '../assets/fotos/alvora-comercial.webp';
import operacao from '../assets/fotos/alvora-operacao.webp';
import helena from '../assets/fotos/alvora-helena.webp';
import rafael from '../assets/fotos/alvora-rafael.webp';
import camila from '../assets/fotos/alvora-camila.webp';
import '../styles/marcas/alvora.css';

const servicos=[
 ['Estratégia empresarial','Transforme objetivos em planos de ação, com prioridades, indicadores e acompanhamento.',estrategia,'Equipe reunida em volta de uma mesa analisando documentos'],
 ['Gestão comercial','Estruture processos comerciais, organize seu funil e melhore a gestão das oportunidades.',comercial,'Profissionais conversando em um escritório amplo'],
 ['Eficiência operacional','Mapeie processos e identifique oportunidades de simplificação e redução de retrabalho.',operacao,'Equipe trabalhando em computadores perto de uma janela'],
];
const etapas=[
 ['Diagnóstico','Conversamos com quem decide e com quem executa, e olhamos os números que já existem.'],
 ['Plano de ação','Você recebe prioridades claras, com responsáveis e prazos combinados com a sua equipe.'],
 ['Evolução','Encontros periódicos para acompanhar os resultados e ajustar o que for preciso.'],
];
const equipe=[
 ['Helena Duarte','Estratégia',helena],
 ['Rafael Moura','Gestão comercial',rafael],
 ['Camila Nunes','Operações',camila],
];
const duvidas=[
 ['Para quais empresas a Alvora trabalha?','Pequenas e médias empresas de diferentes segmentos.'],
 ['Como funciona o primeiro contato?','Você apresenta sua necessidade e marcamos uma conversa para entender o cenário antes de elaborar a proposta.'],
 ['A consultoria é presencial?','Pode ser presencial ou remota, conforme o serviço e a disponibilidade da empresa.'],
 ['Qual é o investimento?','O escopo e o valor são definidos após a conversa. Nenhum serviço é contratado nesta demonstração.'],
];
const menu=[['Serviços','al-servicos'],['Como trabalhamos','al-metodo'],['Equipe','al-equipe'],['Dúvidas','al-duvidas']];
const ir=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});

export default function Alvora(){
 const [enviado,setEnviado]=useState(false),[interesse,setInteresse]=useState(servicos[0][0]);
 const falar=nome=>{setInteresse(nome);ir('al-contato')};
 return <div className="marca alvora"><DemoBar/>
  <main>
   <header><strong>alvora</strong><nav aria-label="Menu da Alvora">{menu.map(([n,id])=><button key={id} className="lk" onClick={()=>ir(id)}>{n}</button>)}</nav><button className="bt" onClick={()=>ir('al-contato')}>Agendar conversa</button></header>
   <section className="al-topo">
    <h1>Cresça com clareza e estratégia.</h1>
    <p>Ajudamos empresas a organizar processos, decidir com confiança e construir um crescimento sustentável.</p>
   </section>
   <figure className="al-capa"><img src={reuniao} width="1800" height="900" alt="Equipe conversando com café em uma sala com janelas amplas e vista para a cidade" fetchpriority="high"/></figure>

   <section className="al-servicos" id="al-servicos"><h2>O que fazemos pela sua empresa</h2>
    <div>{servicos.map(([n,t,f,alt])=><article key={n}><img src={f} width="800" height="620" alt={alt} loading="lazy"/><h3>{n}</h3><p>{t}</p><button className="al-seta" onClick={()=>falar(n)} aria-label={'Conversar sobre '+n}>Conversar sobre isso <ArrowRight size={17}/></button></article>)}</div></section>

   <section className="al-metodo" id="al-metodo">
    <img src={apresentacao} width="1100" height="1200" alt="Consultora apresentando um projeto para a equipe em uma sala iluminada" loading="lazy"/>
    <div><h2>Próximos de quem faz o negócio acontecer.</h2>
     <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 188C230 186 300 160 480 128S780 60 1000 8"/></svg>
     <ol>{etapas.map(([n,t])=><li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ol></div>
   </section>

   <section className="al-equipe" id="al-equipe"><div><h2>Quem vai estar com você</h2><p>Cada projeto tem um responsável do começo ao fim. É com essa pessoa que você fala.</p></div>
    <ul>{equipe.map(([n,c,f])=><li key={n}><img src={f} width="640" height="760" alt={'Retrato de '+n} loading="lazy"/><h3>{n}</h3><p>{c}</p></li>)}</ul></section>

   <section className="al-dupla" id="al-duvidas"><h2>Dúvidas frequentes</h2><div>{duvidas.map(([p,r])=><details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div></section>
  </main>
  <section className="al-contato" id="al-contato"><div><h2>Vamos conversar sobre o próximo passo?</h2><p>Conte um pouco sobre a sua empresa. A primeira conversa serve para entender o momento e ver se podemos ajudar.</p></div>
   <form onSubmit={e=>{e.preventDefault();setEnviado(true)}}>
    <label>Nome<input name="nome" required maxLength={100}/></label><label>E-mail<input name="email" type="email" required/></label>
    <label className="tudo">Interesse<select name="interesse" value={interesse} onChange={e=>setInteresse(e.target.value)}>{servicos.map(([n])=><option key={n}>{n}</option>)}</select></label><label className="tudo">Como podemos ajudar?<textarea name="mensagem" rows={3} required maxLength={500}/></label>
    <button className="bt">Enviar mensagem</button><p role="status">{enviado&&'Solicitação simulada. Nenhuma mensagem foi enviada.'}</p>
   </form></section>
  <footer><strong>alvora</strong><nav aria-label="Rodapé da Alvora">{menu.map(([n,id])=><button key={id} className="lk" onClick={()=>ir(id)}>{n}</button>)}</nav><p>Empresa, pessoas e contatos fictícios. Site criado pela NEX7.</p></footer>
 </div>;
}
