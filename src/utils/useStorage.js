import {useState,useEffect} from 'react';
export function useStorage(key,initial){
 const [value,setValue]=useState(()=>{try{const saved=localStorage.getItem('nex7-demo-'+key);return saved===null?initial:JSON.parse(saved)}catch{return initial}});
 useEffect(()=>{try{localStorage.setItem('nex7-demo-'+key,JSON.stringify(value))}catch{}},[key,value]);
 const reset=()=>setValue(initial);
 return [value,setValue,reset];
}
