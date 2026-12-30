import React,{useState,useEffect,useRef} from 'react'

const empty={studentName:'',department:'',email:'',marks:0}
export default function App(){
  const [rows,setRows]=useState([])
  const [form,set]=useState(empty)
  const [q,search]=useState('')
  const [status,message]=useState('')
  async function request(method='GET',id){
    message('Loading…')
    try {
      const res=await fetch('/students'+(id?'/'+id:''),{method,headers:{'Content-Type':'application/json'},body:['PUT','POST'].includes(method)?JSON.stringify(form):undefined})
      if(!res.ok)throw Error('Request failed '+res.status+' · Check student data and backend.')
      if(method==='GET'){setRows(await res.json());message('')}
      else{set(empty);await request()}
    }catch(e){message(e.message)}
  }
  useEffect(()=>{request()},[])
  return <>
    <form onSubmit={e=>{e.preventDefault();request(form.studentId?'PUT':'POST',form.studentId)}}>
    {Object.keys(empty).map(k=><label key={k}>{k}<input required type={k==='marks'?'number':k==='email'?'email':'text'} min="0" max="100" value={form[k]} onChange={e=>set({...form,[k]:k==='marks'?Number(e.target.value):e.target.value})}/></label>)}
    <button disabled={status==='Loading…'}>{form.studentId?'Update':'Register'}</button></form>
    <p role="status">{status}</p><input placeholder="Search by name" onChange={e=>search(e.target.value)}/>
    {rows.filter(s=>s.studentName.toLowerCase().includes(q.toLowerCase())).map(s=><article key={s.studentId}>
      {s.studentName} · {s.department} · {s.marks}
      <button onClick={()=>set(s)}>Edit</button><button onClick={()=>request('DELETE',s.studentId)}>Delete</button>
    </article>)}</>
}
