import React,{useState,useEffect,useRef} from 'react'
const students=['Asha','Kiran','Divya','Ravi','Anu'].map((name,i)=>({
  id:i+1,name,department:i%2?'ECE':'CSE',marks:70+i*6
}))
const Header=()=> <h2>Class directory</h2>
const Footer=()=> <footer>{students.length} students</footer>
const StudentDetails=({name,department})=> <strong>{name} • {department}</strong>
const StudentCard=({student})=> <article><StudentDetails {...student}/> — {student.marks}/100</article>
function StudentList(){return students.map(s=><StudentCard key={s.id} student={s}/>)}
export default function App(){return <><Header/><StudentList/><Footer/></>}
