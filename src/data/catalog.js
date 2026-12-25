// Edite os contatos oficiais antes da publicação.
export const company = {name:'NEX7', email:'', whatsapp:'5587998027129', whatsappVisivel:'(87) 99802-7129'};
export const whatsappLink = texto => 'https://wa.me/'+company.whatsapp+'?text='+encodeURIComponent(texto);
export const services = [
 {icon:'Globe',title:'Sites e Landing Pages',description:'Sua marca online, gerando contatos.'},
 {icon:'LayoutDashboard',title:'Sistemas web',description:'Clientes, estoque e agenda em um só lugar.'},
 {icon:'Bot',title:'Agentes de IA',description:'Assistentes que conhecem o seu negócio.'},
 {icon:'MessageCircle',title:'Bots para WhatsApp',description:'Atendimento automático para seus clientes.'},
 {icon:'Workflow',title:'Automação de processos',description:'Menos tarefas repetitivas.'},
 {icon:'Layers',title:'Integrações e Power Platform',description:'Suas ferramentas trabalhando juntas.'},
];
export const projects = [
 {id:'alvora',name:'Alvora Consultoria',category:'sites',label:'Site institucional',description:'Um site completo para uma consultoria: serviços, diferenciais, dúvidas frequentes e captação de contatos.',color:'sand',icon:'Globe',tag:'Presença digital'},
 {id:'impulso',name:'Impulso',category:'sites',label:'Landing page e SaaS',description:'Página comercial para apresentar um produto digital, demonstrar recursos e receber solicitações.',color:'violet',icon:'PanelsTopLeft',tag:'Conversão'},
 {id:'agenda',name:'Next Agenda',category:'sistemas',label:'Agendamento e serviços',description:'Calendário, clientes, equipe, horários, confirmação e cancelamento de atendimentos.',color:'mint',icon:'CalendarDays',tag:'Gestão'},
 {id:'crm',name:'Next CRM',category:'sistemas',label:'CRM e gestão comercial',description:'Central de oportunidades, funil de vendas, propostas e acompanhamento comercial.',color:'blue',icon:'Users',tag:'Vendas'},
 {id:'stock',name:'Next Stock',category:'sistemas',label:'Gestão de estoque',description:'Produtos, movimentações, estoque mínimo, pesquisa e acompanhamento do inventário.',color:'slate',icon:'Package',tag:'Operações'},
 {id:'assist',name:'Next Assist',category:'agentes',label:'Agente de IA corporativo',description:'Assistente para consultar uma base de conhecimento e encaminhar demandas internas.',color:'violet',icon:'Bot',tag:'Inteligência artificial'},
 {id:'whatsapp',name:'Next Atendimento',category:'agentes',label:'Bot para WhatsApp',description:'Experiência de atendimento automatizado com menu, consulta de pedidos e encaminhamento humano.',color:'mint',icon:'MessageCircle',tag:'Atendimento'},
 {id:'flow',name:'NextFlow',category:'automacoes',label:'Automação corporativa',description:'Recebimento, validação e registro de documentos, com histórico e revisão de exceções.',color:'blue',icon:'Workflow',tag:'Produtividade'},
];
export const categories=[['todos','Todos'],['sites','Sites'],['sistemas','Sistemas'],['agentes','IA e atendimento'],['automacoes','Automações']];
