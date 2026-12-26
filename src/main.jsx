import React from 'react';
import {createRoot} from 'react-dom/client';
import {ThemeProvider} from './components/Theme';
import App from './App';
import './styles/base.css';
import './styles/project-previews.css';
import './styles/home.css';
import '@fontsource-variable/archivo/wdth.css';
import './styles/identity.css';
import './styles/marcas/fontes.css';
import './styles/marcas/comum.css';
// Marca cada foto quando ela chega (ou falha), para tirar o brilho de carregamento.
for(const tipo of ['load','error'])document.addEventListener(tipo,e=>{if(e.target instanceof HTMLImageElement)e.target.dataset.pronta=''},true);
const montar=()=>createRoot(document.getElementById('root')).render(<ThemeProvider><App/></ThemeProvider>);
// No site publicado o estilo chega sem travar a tela (vite.config.js): só monta depois dele.
const estilo=document.getElementById('estilo');
const ligar=()=>{estilo.media='all';montar()};
if(!estilo)montar();else if(estilo.sheet)ligar();else for(const tipo of ['load','error'])estilo.addEventListener(tipo,ligar,{once:true});
