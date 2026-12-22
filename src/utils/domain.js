export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export const money=n=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const dateLabel=d=>d?.split('-').reverse().join('/')||'—';
export function todayISO(){const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());return now.toISOString().slice(0,10)}
export const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export const stages=['Novo lead','Proposta','Negociação','Ganho','Perdido'];
export function crmTotals(leads){return {count:leads.length,open:leads.filter(l=>!['Ganho','Perdido'].includes(l.stage)).reduce((v,l)=>v+Number(l.value),0),won:leads.filter(l=>l.stage==='Ganho').reduce((v,l)=>v+Number(l.value),0)}}
export function stockStatus(item){return item.qty===0?'Sem estoque':item.qty<=item.min?'Repor':'Normal'}
export function applyMovement(items,id,type,qty){const item=items.find(i=>i.id===id);qty=Number(qty);if(!item||!Number.isInteger(qty)||qty<=0||!['Entrada','Saída'].includes(type))return {ok:false,error:'Informe um produto e uma quantidade inteira válida.'};if(type==='Saída'&&qty>item.qty)return {ok:false,error:'Estoque insuficiente para esta saída.'};return {ok:true,items:items.map(i=>i.id===id?{...i,qty:i.qty+(type==='Entrada'?qty:-qty)}:i),item}}
export function isSlotTaken(bookings,date,time,staff){return bookings.some(b=>b.date===date&&b.time===time&&b.staff===staff&&b.status!=='Cancelado')}
export function replyAgent(input){
 const s=normalize(input);
 if(/senha|acesso|login/.test(s))return {text:'Acesse o portal de TI e selecione “Recuperar acesso”. Valide a identidade pelos canais corporativos. Nunca envie sua senha pelo chat. Se o problema continuar, abra um chamado.',source:'Base interna · Acesso e segurança'};
 if(/ferias|folga|rh|beneficio/.test(s))return {text:'Solicite férias ou informações de benefícios ao RH, informando sua matrícula e o período desejado pelo canal interno. O pedido precisa ser validado pela liderança.',source:'Base interna · Recursos humanos'};
 if(/pedido|compra|nota|document/.test(s))return {text:'Para solicitar uma compra, informe o item, a quantidade, o setor e a justificativa. Notas fiscais devem ser encaminhadas ao financeiro para conferência.',source:'Base interna · Compras e financeiro'};
 if(/chamado|suporte|erro|computador|ti\b/.test(s))return {text:'Descreva o problema, informe o setor e indique se ele está impedindo seu trabalho. Posso preparar um chamado simulado para a equipe de suporte.',source:'Base interna · Suporte de TI'};
 return {text:'Ainda não encontrei essa informação na base demonstrativa. Posso ajudar com acesso, RH, compras ou suporte técnico, ou encaminhar sua solicitação.',source:'Base demonstrativa'};
}
