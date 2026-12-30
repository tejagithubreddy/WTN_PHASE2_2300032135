import React,{useState,useEffect,useRef} from 'react'
const students=['Asha','Kiran','Divya','Ravi','Anu'].map((name,i)=>({
  id:i+1,name,department:i%2?'ECE':'CSE',marks:70+i*6
}))
import {BrowserRouter,Routes,Route,Link,Outlet,useParams} from 'react-router-dom'
function Profile(){
  const {id}=useParams()
  return <article>{students.find(s=>s.id===Number(id))?.name||'Unknown student'}</article>
}
function Directory(){
  return <>{students.map(s=><Link key={s.id} to={'/students/'+s.id}>{s.name}</Link>)}<Outlet/></>
}
export default function App(){
  return <BrowserRouter><Routes><Route path="/" element={<Directory/>}>
    <Route index element={<p>Select a student</p>}/><Route path="students/:id" element={<Profile/>}/>
  </Route></Routes></BrowserRouter>
}
