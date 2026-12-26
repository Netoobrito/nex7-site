import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// O estilo principal deixa de travar a tela, para o sinal de carregamento aparecer logo. Ele continua no <head>,
// antes do estilo das demonstrações, e o main.jsx espera por ele antes de montar o site.
const carregandoPrimeiro={name:'carregando-primeiro',transformIndexHtml:{order:'post',handler:html=>html.replace(/<link rel="stylesheet"([^>]*)>/,`<link rel="stylesheet" id="estilo" media="print" onload="this.media='all'" onerror="this.media='all'"$1>`)}};
export default defineConfig({base:'./',plugins:[react(),carregandoPrimeiro]});
