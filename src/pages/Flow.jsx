import React,{useEffect,useRef,useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid} from '../utils/domain';
import '../styles/marcas/flow.css';

// Cada tipo de documento é uma linha; todas passam pelas mesmas estações.
const linhas=[
 {n:1,nome:'Nota fiscal',cor:'#e3212f',y:60},
 {n:2,nome:'Pedido de compra',cor:'#008c86',y:140},
 {n:3,nome:'Relatório',cor:'#f5a300',y:220,escuro:true},
 {n:4,nome:'Contrato',cor:'#7a3e9d',y:300},
];
const meio=i=>153+i*18;
const curva=(x1,y1,x2,y2)=>{const m=(x1+x2)/2,d=Math.abs(y2-y1)/2;return `H${m-d} L${m+d} ${y2} H${x2}`};
const rota=(i,ok)=>`M60 ${linhas[i].y} ${curva(60,linhas[i].y,400,meio(i))} H690 ${curva(690,meio(i),930,ok?62+i*18:300)}`;
const exemplo=[['relatorio-nov.pdf',2,'Financeiro',true,'09:05'],['pedido-018.pdf',1,'Compras',false,'08:40'],['NF-0042.pdf',0,'Fornecedor Alfa',true,'08:12']].map(([nome,linha,origem,ok,hora],i)=>({id:'v'+i,nome,linha,origem,ok,hora}));
const fases=['Partiu','Lendo o documento','Conferindo os dados','Chegou'];

export default function Flow(){
 const [viagens,setViagens,limpar]=useStorage('flow-linhas',exemplo);
 const [linha,setLinha]=useState(0),[anexo,setAnexo]=useState(true),[trem,setTrem]=useState(null),[fase,setFase]=useState(-1),[fim,setFim]=useState(null),[soRevisao,setSoRevisao]=useState(false);
 const caminho=useRef(null),vagao=useRef(null),mapa=useRef(null);
 useEffect(()=>{
  if(!trem)return;const p=caminho.current,L=p.getTotalLength();
  const chegar=()=>{setFase(3);setFim(trem);setViagens(l=>[trem,...l].slice(0,40));setTrem(null)};
  const por=k=>{const a=p.getPointAtLength(L*k),b=p.getPointAtLength(Math.min(L,L*k+2));vagao.current?.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${k<1?Math.atan2(b.y-a.y,b.x-a.x)*57.3:0})`);const m=mapa.current;if(m&&m.scrollWidth>m.clientWidth)m.scrollLeft=a.x/1000*m.scrollWidth-m.clientWidth/2;return a.x};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){chegar();return}
  let id;const t0=performance.now(),dura=4200;
  const passo=t=>{const k=Math.min(Math.max(t-t0,0)/dura,1),x=por(k);setFase(x<400?0:x<640?1:2);if(k<1)id=requestAnimationFrame(passo);else chegar()};
  id=requestAnimationFrame(passo);return()=>cancelAnimationFrame(id);
 },[trem]);
 function partir(e){e.preventDefault();if(trem)return;const f=new FormData(e.currentTarget);setFim(null);setFase(0);if(innerWidth<900)mapa.current?.scrollIntoView({behavior:'smooth',block:'center'});
  setTrem({id:uid(),nome:String(f.get('nome')).trim()||'documento.pdf',origem:String(f.get('origem')).trim()||'Sem origem',linha,ok:anexo,hora:new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})})}
 const revisar=viagens.filter(v=>!v.ok).length,painel=viagens.filter(v=>!soRevisao||!v.ok);
 const Bola=({i})=><i className="fl-bola" style={{background:linhas[i].cor,color:linhas[i].escuro?'#111':'#fff'}}>{linhas[i].n}</i>;
 return <div className="marca flow"><DemoBar onReset={()=>{if(confirm('Reiniciar as viagens de exemplo?')){setTrem(null);limpar();setFim(null);setFase(-1);setSoRevisao(false)}}}/>
  <main>
   <header><h1>NextFlow</h1><p>Cada documento pega a sua linha e chega sozinho no lugar certo.</p></header>
   <div className="fl-mapa" ref={mapa}><svg viewBox="0 0 1000 360" role="img" aria-label="Mapa: quatro linhas de documentos passam por Leitura e Conferência e chegam em Registrado ou em Revisão">
    {linhas.map((l,i)=><g key={l.n} fill="none" stroke={l.cor} strokeWidth="13" strokeLinejoin="round" opacity={trem&&trem.linha!==i?.25:1}><path d={rota(i,true)}/></g>)}
    <path d="M690 207 H738 L831 300 H930" fill="none" stroke="#111" strokeWidth="5" strokeDasharray="3 11" strokeLinecap="round"/>
    {trem&&!trem.ok&&<path d={rota(trem.linha,false)} fill="none" stroke={linhas[trem.linha].cor} strokeWidth="13" strokeLinejoin="round"/>}
    {linhas.map((l,i)=><g key={l.n}><circle cx="60" cy={l.y} r="17" fill={l.cor}/><text x="60" y={l.y+7} textAnchor="middle" className="num" style={{fill:l.escuro?'#111':'#fff'}}>{l.n}</text><text x="50" y={l.y-24}>{l.nome}</text></g>)}
    {[[430,'Leitura',1],[640,'Conferência',2]].map(([x,n,f])=><g key={n} className={fase>=f?'on':''}><rect x={x-15} y="138" width="30" height="84" rx="15"/><text x={x} y="122" textAnchor="middle" className="est">{n}</text></g>)}
    <g className={fim?.ok?'on':''}><rect x="915" y="46" width="30" height="86" rx="15"/><text x="945" y="30" textAnchor="end" className="est">Registrado</text></g>
    <g className={fim&&!fim.ok?'on rev':''}><circle cx="930" cy="300" r="17"/><text x="945" y="342" textAnchor="end" className="est">Revisão</text></g>
    {trem&&<><path ref={caminho} d={rota(trem.linha,trem.ok)} fill="none"/><g ref={vagao} className="fl-trem"><rect x="-34" y="-15" width="68" height="30" rx="9"/><rect x="-24" y="-7" width="13" height="11" rx="2" className="jan"/><rect x="-6" y="-7" width="13" height="11" rx="2" className="jan"/><rect x="12" y="-7" width="13" height="11" rx="2" className="jan"/></g></>}
   </svg></div>
   <div className="fl-baixo">
    <form onSubmit={partir} style={{'--l':linhas[linha].cor,'--lt':linhas[linha].escuro?'#111':'#fff'}}>
     <h2>Bilhete</h2>
     <label>Documento<input name="nome" defaultValue="documento-exemplo.pdf" required maxLength={40}/></label>
     <label>De onde vem<input name="origem" defaultValue="Fornecedor Beta" required maxLength={30}/></label>
     <fieldset><legend>Linha</legend>{linhas.map((l,i)=><label key={l.n}><input type="radio" name="linha" checked={linha===i} onChange={()=>setLinha(i)}/><Bola i={i}/><span>{l.nome}</span></label>)}</fieldset>
     <label className="fl-anexo"><input type="checkbox" checked={anexo} onChange={e=>setAnexo(e.target.checked)}/> Tem anexo válido</label>
     <button disabled={!!trem}>{trem?fases[Math.max(fase,0)]+'...':'Embarcar'}</button>
     <p role="status">{fim?(fim.ok?fim.nome+' chegou em Registrado.':fim.nome+' parou em Revisão: falta o anexo.'):''}</p>
    </form>
    <section className="fl-painel" aria-label="Chegadas"><div><h2>Chegadas</h2><button aria-pressed={soRevisao} onClick={()=>setSoRevisao(v=>!v)}>{soRevisao?'Ver todas':'Só revisão ('+revisar+')'}</button></div>
     <ul>{painel.map(v=><li key={v.id}><time>{v.hora}</time><Bola i={v.linha}/><span><b>{v.nome}</b><small>{v.origem}</small></span>{v.ok?<em>Registrado</em>:<button onClick={()=>setViagens(l=>l.map(x=>x.id===v.id?{...x,ok:true}:x))} aria-label={'Liberar '+v.nome}>Liberar</button>}</li>)}</ul>
     {!painel.length&&<p>Nenhum documento parado.</p>}
    </section>
   </div>
  </main>
 </div>;
}
