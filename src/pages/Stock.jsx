import React,{useState} from 'react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,stockStatus,applyMovement,normalize} from '../utils/domain';
import '../styles/marcas/stock.css';

const seed=[{id:'s1',name:'Produto A',sku:'SKU-001',qty:24,min:5,category:'Office'},{id:'s2',name:'Produto B',sku:'SKU-002',qty:3,min:5,category:'Insumos'},{id:'s3',name:'Produto C',sku:'SKU-003',qty:18,min:8,category:'Equipamentos'},{id:'s4',name:'Produto D',sku:'SKU-004',qty:12,min:4,category:'Insumos'}];

export default function Stock(){
 const [itens,setItens,limpar]=useStorage('stock-v1',seed),[logs,setLogs,limparLogs]=useStorage('stock-logs-v1',[]);
 const [aberto,setAberto]=useState(null),[qtd,setQtd]=useState(1),[erro,setErro]=useState(''),[busca,setBusca]=useState(''),[baixo,setBaixo]=useState(false),[novo,setNovo]=useState(false),[avisoNovo,setAvisoNovo]=useState('');
 const nBaixo=itens.filter(i=>i.qty<=i.min).length,topo=Math.max(...itens.map(i=>Math.max(i.qty,i.min)),1);
 const vis=itens.filter(i=>normalize(i.name+' '+i.sku+' '+i.category).includes(normalize(busca))&&(!baixo||i.qty<=i.min));
 function mover(id,tipo){const r=applyMovement(itens,id,tipo,qtd);if(!r.ok){setErro(r.error);return}setItens(r.items);setErro('');setLogs(l=>[{id:uid(),item:r.item.name,type:tipo,qty:Number(qtd),date:new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})},...l]);setQtd(1)}
 function criar(e){e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('nome')).trim(),sku=String(f.get('sku')).trim();if(!name||!sku)return;
  if(itens.some(x=>normalize(x.sku)===normalize(sku))){setAvisoNovo('Esse código já existe.');return}
  setItens(l=>[...l,{id:uid(),name,sku,category:String(f.get('cat')).trim()||'Geral',qty:Number(f.get('qtd')),min:Number(f.get('min'))}]);setAvisoNovo('');setNovo(false)}
 return <div className="marca stock"><DemoBar onReset={()=>{if(confirm('Reiniciar estoque e histórico fictícios?')){limpar();limparLogs();setAberto(null);setErro('');setBusca('');setBaixo(false)}}}/>
  <main>
   <header><h1>Next Stock</h1><p>{itens.reduce((a,i)=>a+i.qty,0)} unidades em {itens.length} produtos</p></header>
   <div className="st-barra"><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Buscar produto ou código" aria-label="Buscar produto ou código"/><button className="lk" aria-pressed={baixo} onClick={()=>setBaixo(v=>!v)}>Repor ({nBaixo})</button><button className="lk" aria-expanded={novo} onClick={()=>setNovo(v=>!v)}>{novo?'Fechar':'Novo produto'}</button></div>
   {novo&&<form onSubmit={criar}><label>Nome<input name="nome" required maxLength={80} autoFocus/></label><label>Código<input name="sku" required maxLength={25}/></label><label>Categoria<input name="cat" maxLength={50}/></label><label>Saldo<input name="qtd" type="number" min="0" max="999999" required defaultValue="0"/></label><label>Mínimo<input name="min" type="number" min="0" max="999999" required defaultValue="5"/></label><button className="bt">Cadastrar</button><p role="status">{avisoNovo}</p></form>}
   <ul className="st-lista">{vis.map(i=>{const s=stockStatus(i),on=aberto===i.id;return <li key={i.id} className={(s==='Normal'?'':'repor')+(on?' on':'')}>
    <button aria-expanded={on} onClick={()=>{setAberto(on?null:i.id);setQtd(1);setErro('')}}><span><b>{i.name}</b><small>{i.sku}, {i.category}</small></span><span className="st-nivel" aria-hidden="true"><i style={{width:i.qty/topo*100+'%'}}/><em style={{left:i.min/topo*100+'%'}}/></span><small className="st-sit">{s==='Normal'?'mín. '+i.min:s}</small><strong>{i.qty}</strong></button>
    {on&&<div className="st-mover"><button aria-label="Menos" onClick={()=>setQtd(q=>Math.max(1,Number(q)-1))}>−</button><input type="number" min="1" max="9999" value={qtd} onChange={e=>setQtd(e.target.value)} aria-label="Quantidade"/><button aria-label="Mais" onClick={()=>setQtd(q=>Number(q)+1)}>+</button><button className="bt" onClick={()=>mover(i.id,'Entrada')}>Entrada</button><button className="bt st-sai" onClick={()=>mover(i.id,'Saída')}>Saída</button><p role="status">{erro}</p></div>}
   </li>})}</ul>
   {!vis.length&&<p className="vazio">Nenhum produto encontrado.</p>}
   <section className="st-hist"><h2>Movimentações</h2>{logs.length?<ul>{logs.slice(0,12).map(l=><li key={l.id}><span>{l.date}</span><span>{l.item}</span><b>{l.type==='Entrada'?'+':'−'}{l.qty}</b></li>)}</ul>:<p>Toque em um produto para registrar entrada ou saída.</p>}</section>
  </main>
 </div>;
}
