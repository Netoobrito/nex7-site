import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {ThemeToggle} from './Theme';

export default function DemoBar({onReset}){
 return <div className="demo-bar">
  <a href="#projetos"><ArrowLeft size={16}/> Voltar para a NEX7</a>
  <div>{onReset&&<button onClick={onReset}>Reiniciar</button>}<span>Dados fictícios</span><ThemeToggle/></div>
 </div>;
}
