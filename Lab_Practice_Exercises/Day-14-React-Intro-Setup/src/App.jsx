import React,{useState,useEffect,useRef} from 'react'
const students=['Asha','Kiran','Divya','Ravi','Anu'].map((name,i)=>({
  id:i+1,name,department:i%2?'ECE':'CSE',marks:70+i*6
}))
function Welcome({student}){
  return <h2>Welcome, {student.name} · {student.department}</h2>
}
export default function App(){return <Welcome student={students[0]}/>}
