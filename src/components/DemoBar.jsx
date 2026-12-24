import React from 'react';
import {ArrowLeft,RotateCcw} from 'lucide-react';

export default function DemoBar({onReset}){
 return <div className="demo-bar">
  <a href="#projetos"><ArrowLeft size={17}/> Voltar para a NEX7</a>
  <div><span>Projeto de exemplo, dados fictícios</span>{onReset&&<button onClick={onReset}><RotateCcw size={15}/> Reiniciar</button>}</div>
 </div>;
}
