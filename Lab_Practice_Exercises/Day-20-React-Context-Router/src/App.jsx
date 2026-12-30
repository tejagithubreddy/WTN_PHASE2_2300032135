import React,{useState,useEffect,useRef} from 'react'
const students=['Asha','Kiran','Divya','Ravi','Anu'].map((name,i)=>({
  id:i+1,name,department:i%2?'ECE':'CSE',marks:70+i*6
}))
import {BrowserRouter,Routes,Route,Link,Navigate} from 'react-router-dom'
const Auth=React.createContext(false)
function Dashboard(){
  return React.useContext(Auth)?<article>Student dashboard · {students[0].name}</article>:<Navigate to="/" replace/>
}
export default function App(){
  const [active,toggle]=useState(false)
  return <Auth.Provider value={active}><BrowserRouter>
    {['','student','courses','about'].map(p=><Link key={p} to={'/'+p}>{p||'home'}</Link>)}
    <button onClick={()=>toggle(!active)}>{active?'Sign out':'Demo sign in'}</button>
    <Routes><Route path="/" element={<p>Sign in to open the dashboard.</p>}/>
    <Route path="/student" element={<Dashboard/>}/>
    <Route path="/courses" element={<p>Java · SQL</p>}/>
    <Route path="/about" element={<p>Context and routing lab</p>}/></Routes>
  </BrowserRouter></Auth.Provider>
}
