import React,{useState} from 'react';
import {Delete} from 'lucide-react';
import DemoBar from '../components/DemoBar';
import {useStorage} from '../utils/useStorage';
import {uid,stockStatus,applyMovement,normalize} from '../utils/domain';
import '../styles/marcas/stock.css';

const exemplo=[['Parafuso M8','PRF-008',24,6,'Fixação'],['Luva nitrílica','LUV-021',3,8,'Segurança'],['Fita isolante','FIT-104',18,8,'Elétrica'],['Broca 6 mm','BRC-006',12,4,'Corte'],['Capacete','CAP-300',5,5,'Segurança'],['Cabo 2,5 mm','CAB-025',30,10,'Elétrica']]
 .map(([name,sku,qty,min,category],i)=>({id:'k'+i,name,sku,qty,min,category}));
// Listras do código de barras, sempre iguais para o mesmo código.
const barras=t=>{let x=0;const r=[];for(let i=0;i<22;i++){const c=t.charCodeAt(i%t.length)*(i+3),w=1+c%3;r.push([x,w]);x+=w+1+c%2}return [r,x]};
function Codigo({t}){const [r,w]=barras(t);return <svg className="st-cod" viewBox={'0 0 '+w+' 20'} preserveAspectRatio="none" aria-hidden="true">{r.map(([x,l])=><rect key={x} x={x} width={l} height="20"/>)}</svg>}

export default function Stock(){
 const [itens,setItens,limpar]=useStorage('stock-galpao',exemplo),[fita,setFita,limparFita]=useStorage('stock-fita',[]);
 const [sel,setSel]=useState('k1'),[num,setNum]=useState(''),[msg,setMsg]=useState(''),[erro,setErro]=useState(false),[busca,setBusca]=useState(''),[soBaixo,setSoBaixo]=useState(false),[novo,setNovo]=useState(false),[avisoNovo,setAvisoNovo]=useState('');
 const item=itens.find(i=>i.id===sel)||itens[0],baixos=itens.filter(i=>i.qty<=i.min).length;
 const vis=itens.filter(i=>normalize(i.name+' '+i.sku+' '+i.category).includes(normalize(busca))&&(!soBaixo||i.qty<=i.min));
 const bipar=id=>{setSel(id);setNum('');setMsg('');setErro(false);if(innerWidth<=980)requestAnimationFrame(()=>document.getElementById('coletor')?.scrollIntoView({behavior:'smooth',block:'center'}))};
 const tecla=k=>{setMsg('');setErro(false);setNum(n=>k==='x'?n.slice(0,-1):(n+k).replace(/^0+/,'').slice(0,4))};
 function mover(tipo){const r=applyMovement(itens,item.id,tipo,num);setErro(!r.ok);if(!r.ok){setMsg(num?r.error:'Digite a quantidade.');return}
  setItens(r.items);setFita(l=>[{id:uid(),nome:item.name,tipo,n:Number(num),hora:new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})},...l].slice(0,30));setMsg(tipo+' registrada');setNum('')}
 function criar(e){e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get('nome')).trim(),sku=String(f.get('sku')).trim().toUpperCase();
  if(!name||!sku)return;if(itens.some(i=>normalize(i.sku)===normalize(sku))){setAvisoNovo('Esse código já existe.');return}
  const id=uid();setItens(l=>[...l,{id,name,sku,category:String(f.get('cat')).trim()||'Geral',qty:Number(f.get('qtd')),min:Number(f.get('min'))}]);setAvisoNovo('');setNovo(false);setSel(id)}
 return <div className="marca stock"><DemoBar onReset={()=>{if(confirm('Reiniciar o galpão de exemplo?')){limpar();limparFita();setSel('k1');setNum('');setMsg('');setSoBaixo(false);setBusca('')}}}/>
  <main>
   <header><h1>NEXT<br/>STOCK</h1><p><b>{itens.reduce((a,i)=>a+i.qty,0)}</b> caixas</p><button aria-pressed={soBaixo} className={baixos?'alerta':''} onClick={()=>setSoBaixo(v=>!v)}><b>{baixos}</b> {soBaixo?'ver tudo':'para repor'}</button></header>
   <div className="st-corpo">
    <section className="st-galpao" aria-label="Prateleiras">
     <div className="st-acoes"><input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Nome, código ou setor" aria-label="Procurar produto"/><button onClick={()=>setNovo(v=>!v)} aria-expanded={novo}>{novo?'Fechar':'+ Produto'}</button></div>
     {novo&&<form onSubmit={criar}><label>Nome<input name="nome" required maxLength={30} autoFocus/></label><label>Código<input name="sku" required maxLength={12}/></label><label>Setor<input name="cat" maxLength={20}/></label><label>Caixas<input name="qtd" type="number" min="0" max="9999" defaultValue="0" required/></label><label>Mínimo<input name="min" type="number" min="0" max="9999" defaultValue="5" required/></label><button>Etiquetar</button><p role="status">{avisoNovo}</p></form>}
     <ul>{vis.map(i=>{const s=stockStatus(i),baixo=s!=='Normal';return <li key={i.id}><button className={(item?.id===i.id?'sel ':'')+(baixo?'baixo':'')} aria-pressed={item?.id===i.id} onClick={()=>bipar(i.id)}>
      <span className="st-vao" aria-hidden="true">{Array.from({length:Math.min(i.qty,30)},(_,k)=><i key={k}/>)}{baixo&&<em>{s}</em>}</span>
      <span className="st-etq"><span><b>{i.name}</b><small>{i.sku}, mín. {i.min}</small><Codigo t={i.sku}/></span><strong>{i.qty}</strong></span>
     </button></li>})}</ul>
     {!vis.length&&<p className="st-nada">Nada nesta prateleira.</p>}
    </section>
    <aside>
     <div className="st-coletor" id="coletor">
      <div className={'st-visor'+(erro?' erro':'')} role="status"><small>{item?.sku}</small><strong>{item?.name}</strong><p><span>saldo {item?.qty}</span><b>{num||'0'}</b></p><em>{msg||'Digite e escolha'}</em></div>
      <div className="st-teclas">{['1','2','3','4','5','6','7','8','9'].map(k=><button key={k} onClick={()=>tecla(k)}>{k}</button>)}<button className="sai" onClick={()=>mover('Saída')}>Saída</button><button onClick={()=>tecla('0')}>0</button><button className="ent" onClick={()=>mover('Entrada')}>Entrada</button></div>
      <button className="st-apaga" onClick={()=>tecla('x')}><Delete size={18}/> Apagar</button>
     </div>
     <div className="st-fita"><h2>Movimento</h2><ol>{fita.map(l=><li key={l.id}><span>{l.hora}</span><span>{l.nome}</span><b>{l.tipo==='Entrada'?'+':'−'}{l.n}</b></li>)}</ol>{!fita.length&&<p>Sem movimento ainda.</p>}</div>
    </aside>
   </div>
  </main>
 </div>;
}
