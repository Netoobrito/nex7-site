import React,{useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,stockStatus,applyMovement,normalize} from '../utils/domain';
import vaso from '../assets/fotos/oriz-vaso.webp';
import copo from '../assets/fotos/oriz-copo.webp';
import luminaria from '../assets/fotos/oriz-luminaria.webp';
import cadeira from '../assets/fotos/oriz-cadeira.webp';
import vela from '../assets/fotos/oriz-vela.webp';
import almofada from '../assets/fotos/oriz-almofada.webp';
import '../styles/marcas/stock.css';

const fotos={vaso,copo,luminaria,cadeira,vela,almofada};
const seed=[
 {id:'s1',name:'Vaso Anel',sku:'CER-014',qty:24,min:6,category:'Cerâmica',foto:'vaso'},
 {id:'s2',name:'Luminária Cúpula',sku:'LUZ-003',qty:3,min:5,category:'Iluminação',foto:'luminaria'},
 {id:'s3',name:'Cadeira Faia',sku:'MOV-021',qty:9,min:4,category:'Móveis',foto:'cadeira'},
 {id:'s4',name:'Copo Areia',sku:'CER-032',qty:46,min:12,category:'Cerâmica',foto:'copo'},
 {id:'s5',name:'Vela Cedro',sku:'ARO-008',qty:0,min:10,category:'Aromas',foto:'vela'},
 {id:'s6',name:'Almofada Trama',sku:'TEX-011',qty:17,min:8,category:'Têxtil',foto:'almofada'},
];

export default function Stock(){
 const [itens,setItens,limpar]=useStorage('stock-v2',seed),[logs,setLogs,limparLogs]=useStorage('stock-logs-v2',[]);
 const [aberto,setAberto]=useState(null),[qtd,setQtd]=useState(1),[erro,setErro]=useState(''),[busca,setBusca]=useState(''),[baixo,setBaixo]=useState(false),[novo,setNovo]=useState(false),[avisoNovo,setAvisoNovo]=useState('');
 const nBaixo=itens.filter(i=>i.qty<=i.min).length,sel=itens.find(i=>i.id===aberto);
 const vis=itens.filter(i=>normalize(i.name+' '+i.sku+' '+i.category).includes(normalize(busca))&&(!baixo||i.qty<=i.min));
 const abrir=id=>{setAberto(a=>a===id?null:id);setQtd(1);setErro('')};
 function mover(tipo){const r=applyMovement(itens,aberto,tipo,qtd);if(!r.ok){setErro(r.error);return}setItens(r.items);setErro('');setLogs(l=>[{id:uid(),item:r.item.name,type:tipo,qty:Number(qtd),date:new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})},...l]);setQtd(1)}
 function criar(e){e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('nome')).trim(),sku=String(f.get('sku')).trim();if(!name||!sku)return;
  if(itens.some(x=>normalize(x.sku)===normalize(sku))){setAvisoNovo('Esse código já existe.');return}
  setItens(l=>[...l,{id:uid(),name,sku,category:String(f.get('cat')).trim()||'Geral',qty:Number(f.get('qtd')),min:Number(f.get('min'))}]);setAvisoNovo('');setNovo(false)}
 return <div className="marca stock"><DemoBar onReset={()=>{if(confirm('Reiniciar estoque e histórico fictícios?')){limpar();limparLogs();setAberto(null);setErro('');setBusca('');setBaixo(false)}}}/>
  <main>
   <header><h1>oriz</h1><p>Objetos para a casa<br/>{itens.reduce((a,i)=>a+i.qty,0)} unidades, {itens.length} produtos</p></header>
   <div className="st-barra"><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Buscar produto ou código" aria-label="Buscar produto ou código"/><button className="lk" aria-pressed={baixo} onClick={()=>setBaixo(v=>!v)}>Repor ({nBaixo})</button><button className="lk" aria-expanded={novo} onClick={()=>setNovo(v=>!v)}>{novo?'Fechar':'Novo produto'}</button></div>
   {novo&&<form onSubmit={criar}><label>Nome<input name="nome" required maxLength={80} autoFocus/></label><label>Código<input name="sku" required maxLength={25}/></label><label>Categoria<input name="cat" maxLength={50}/></label><label>Saldo<input name="qtd" type="number" min="0" max="999999" required defaultValue="0"/></label><label>Mínimo<input name="min" type="number" min="0" max="999999" required defaultValue="5"/></label><button className="bt">Cadastrar</button><p role="status">{avisoNovo}</p></form>}
   <div className="st-area">
    <div><ul className="st-lista">{vis.map(i=>{const s=stockStatus(i);return <li key={i.id} className={s==='Normal'?'':'repor'}>
     <button aria-pressed={aberto===i.id} onClick={()=>abrir(i.id)}>{fotos[i.foto]?<img src={fotos[i.foto]} width="640" height="720" alt="" loading="lazy"/>:<span className="st-sem" aria-hidden="true">{i.name[0]}</span>}
      <span className="st-nome"><b>{i.name}</b><small>{i.sku}</small></span><strong>{i.qty}</strong><small className="st-sit">{s==='Normal'?'mínimo '+i.min:s}</small></button></li>})}</ul>
     {!vis.length&&<p className="vazio">Nenhum produto encontrado.</p>}</div>
    <aside className={sel?'on':''}>{sel?<section className="st-mover"><div><h2>{sel.name}</h2><button className="lk" onClick={()=>setAberto(null)}>Fechar</button></div><p>{sel.category}. Saldo {sel.qty}, mínimo {sel.min}.</p>
      <div className="st-qtd"><button aria-label="Menos" onClick={()=>setQtd(q=>Math.max(1,Number(q)-1))}>−</button><input type="number" min="1" max="9999" value={qtd} onChange={e=>setQtd(e.target.value)} aria-label="Quantidade"/><button aria-label="Mais" onClick={()=>setQtd(q=>Number(q)+1)}>+</button></div>
      <div className="st-acoes"><button className="bt" onClick={()=>mover('Entrada')}>Entrada</button><button className="bt st-sai" onClick={()=>mover('Saída')}>Saída</button></div><p role="status" className="cor">{erro}</p></section>
     :<p className="st-dica">Toque em um produto para registrar entrada ou saída.</p>}
     <section className="st-hist"><h2>Movimentações</h2>{logs.length?<ul>{logs.slice(0,8).map(l=><li key={l.id}><span>{l.date}</span><span>{l.item}</span><b>{l.type==='Entrada'?'+':'−'}{l.qty}</b></li>)}</ul>:<p>Nenhuma ainda.</p>}</section></aside>
   </div>
   <footer>Loja, produtos e saldos fictícios. Sistema Next Stock, criado pela NEX7.</footer>
  </main>
 </div>;
}
