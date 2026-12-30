import React,{useState,useEffect,useRef} from 'react'
const students=['Asha','Kiran','Divya','Ravi','Anu'].map((name,i)=>({
  id:i+1,name,department:i%2?'ECE':'CSE',marks:70+i*6
}))
function StudentCard({id,name,marks,department}){
  return <article>#{id} {name} · {department} · {marks} marks</article>
}
export default function App(){
  const [count,setCount]=useState(0)
  const [q,search]=useState('')
  const [marks,set]=useState([70,80,90])
  const total=marks.reduce((a,b)=>a+b,0)
  return <>
    <button onClick={()=>setCount(count+1)}>Count {count}</button>
    <h2>Marks calculator</h2>
    {marks.map((v,i)=><input aria-label={'Paper '+(i+1)} type="number" min="0" max="100" key={i} value={v} onChange={e=>set(marks.map((m,j)=>i===j?Number(e.target.value):m))}/>)}
    <p>{marks.some(v=>v<0||v>100)?'Enter marks from 0 to 100':'Total '+total+' · Average '+(total/3).toFixed(2)+' · '+(marks.every(v=>v>=40)?'Pass':'Fail')}</p>
    <input placeholder="Search students" value={q} onChange={e=>search(e.target.value)}/>
    {students.filter(s=>s.name.toLowerCase().includes(q.toLowerCase())).map(s=><StudentCard key={s.id} {...s}/>)}
  </>
}
