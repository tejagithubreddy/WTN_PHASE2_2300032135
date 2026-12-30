import React,{useState,useEffect,useRef} from 'react'
const students=['Asha','Kiran','Divya','Ravi','Anu'].map((name,i)=>({
  id:i+1,name,department:i%2?'ECE':'CSE',marks:70+i*6
}))
class Observer extends React.Component{
  componentDidMount(){console.log('Mounted')}
  componentDidUpdate(){console.log('Changed',this.props.name)}
  componentWillUnmount(){console.log('Removed')}
  render(){return <p>Class greeting · {this.props.name}</p>}
}
function HookObserver({name}){
  useEffect(()=>{console.log('Active',name);return ()=>console.log('Cleanup',name)},[name])
  return <p>Hook greeting · {name}</p>
}
export default function App(){
  const input=useRef(null)
  const [name,set]=useState('')
  return <><form onSubmit={e=>{e.preventDefault();set(input.current.value)}}>
    <input ref={input} required onChange={e=>console.log(e.target.value)}/>
    <button type="button" onClick={()=>input.current.focus()}>Focus</button>
    <button>Greet</button></form>
    {name&&<><Observer name={name}/><HookObserver name={name}/><button onClick={()=>set('')}>Unmount</button></>}</>
}
