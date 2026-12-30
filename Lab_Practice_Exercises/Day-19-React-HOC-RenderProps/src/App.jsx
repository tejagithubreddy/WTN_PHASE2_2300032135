import React,{useState,useEffect,useRef} from 'react'
const students=['Asha','Kiran','Divya','Ravi','Anu'].map((name,i)=>({
  id:i+1,name,department:i%2?'ECE':'CSE',marks:70+i*6
}))
function withLogger(View){
  return function Logged(props){
    useEffect(()=>console.log('Rendered',View.name),[])
    return <View {...props}/>
  }
}
function StudentList(){return <p>{students.map(s=>s.name).join(', ')}</p>}
function CourseList(){return <p>Networks, Databases</p>}
const People=withLogger(StudentList),Subjects=withLogger(CourseList)
const Summary=({render})=>render(students.length)
export default function App(){return <><People/><Subjects/><Summary render={n=><strong>{n} enrolled</strong>}/></>}
