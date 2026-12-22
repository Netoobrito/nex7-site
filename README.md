# NEX7 | site e portfólio React

Segunda versão visual, independente da versão institucional anterior. Estética tecnológica dark-first com iluminação azul, navegação flutuante, tipografia de destaque, prévia interativa de cinco soluções e oito demonstrações independentes. O tema claro/escuro é persistente (escuro por padrão), com a logo original preservada. Projetos fictícios, sem servidor.

## Executar

Pré-requisito: Node.js 20 ou superior (recomendado Node.js 22 LTS ou superior) e npm.

```bash
npm install
npm run dev
```

Acesse a URL indicada no terminal (normalmente http://localhost:5173).

### Gerar e visualizar versão de produção

```bash
npm run build
npm run preview
```

A pasta `dist/` incluída no ZIP já contém a compilação testada. Para publicar em hospedagem estática, envie o conteúdo de `dist/`. Não abra o HTML compilado com duplo clique; sirva a pasta por HTTP. As rotas usam hash (por exemplo, `/#/demo/crm`) e não precisam de regras especiais de redirecionamento.

## Estrutura

```
src/
  assets/         Logo original da NEX7
  components/     Componentes reutilizáveis e tema
  data/           Catálogo de serviços/projetos e configuração da empresa
  pages/          Home e uma página React para cada demonstração
  styles/         Estilos base, institucional, sistemas e sites de exemplo
  utils/          Lógica de domínio e armazenamento local
  App.jsx         Navegação por rotas com hash
  main.jsx        Entrada da aplicação
tests/            Testes unitários da lógica de negócio
public/           Favicon
dist/             Build de produção
```

## Página inicial

A área Workspace permite alternar entre CRM, agente de IA, WhatsApp, automação de documentos e site institucional; cada aba tem uma prévia própria e link para a página demonstrativa completa. O portfólio possui filtros; as perguntas frequentes são interativas.

## Portfólio

- **Alvora Consultoria** — site institucional de serviços, FAQ e formulário fictício.
- **Impulso** — landing page de SaaS com recursos, planos fictícios e captação simulada.
- **Next Agenda** — criação de atendimentos, seleção de horários e responsáveis, confirmação e cancelamento.
- **Next CRM** — oportunidades comerciais, filtros, funil, cadastro, mudança de etapa e exclusão.
- **Next Stock** — produtos, entradas/saídas, alertas de estoque mínimo e histórico.
- **Next Assist** — chat com respostas simuladas por regras, temas de base de conhecimento e chamados fictícios.
- **Next Atendimento** — bot demonstrativo de WhatsApp com menu, consulta de pedido fictício `1234`, encaminhamento, resposta humana simulada e encerramento.
- **NextFlow** — simulação de classificação e registro de documentos; exceções para revisão.

## Configuração

Em `src/data/catalog.js`, edite `company.email` e `company.whatsapp` (somente DDI + DDD + número, sem símbolos) quando os canais oficiais estiverem definidos. O formulário prepara a solicitação e pode abrir a mensagem no cliente de e-mail ou WhatsApp se os contatos forem configurados. Não há envio automático.

Agenda, CRM, estoque, chamados e execuções armazenam dados fictícios no localStorage. O botão de reiniciar de cada sistema restaura os dados iniciais. Os chats funcionam em memória; não há integração real com IA, WhatsApp, e-mail ou APIs. Não use dados reais/sensíveis neste ambiente.

## Testes

```bash
npm test
npm run build
```

A versão foi também verificada em navegador Chromium com abertura das oito rotas, interações centrais (CRM, estoque, agenda, agente, WhatsApp, automação e formulários), alternância de tema e larguras desktop/celular. Antes de publicar, configure os contatos oficiais e revise a privacidade, segurança, acessibilidade e integrações de produção.

## Desenvolvido por

Edvaldo Neto e Wender Filho.
