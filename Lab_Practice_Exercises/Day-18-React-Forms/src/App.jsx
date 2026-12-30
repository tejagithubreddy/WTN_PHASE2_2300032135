import React,{useState,useEffect,useRef} from 'react'

function Registration({onSave}){
  const [name,set]=useState('')
  return <form onSubmit={e=>{e.preventDefault();onSave(Object.fromEntries(new FormData(e.currentTarget)))}}>
    <input required placeholder="Name" name="name" value={name} onChange={e=>set(e.target.value)}/>
    <input required placeholder="Roll number" name="roll" pattern="[A-Za-z0-9]{3,16}"/>
    <input required type="email" name="email" placeholder="Email"/>
    <input required name="department" placeholder="Department"/>
    <select name="gender" required><option value="">Gender</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select>
    <button>Register</button></form>
}
export default function App(){
  const [record,set]=useState(null)
  return <><Registration onSave={set}/>{record&&<article>{Object.values(record).join(' · ')}</article>}</>
}
