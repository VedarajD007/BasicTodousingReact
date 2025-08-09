import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

import {v4 as uuidv4}from 'uuid';

function App() {
  const[todo,setTodo]=useState("")
  const[todos,setTodos]=useState([])
  useEffect(()=>{
    let todostring=localStorage.getItem("todos")
    if(todostring){
      let  todos=JSON.parse(localStorage.getItem("todos"))
      setTodos(todos);
    }

  },[])
  const savetolocals=()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  }

   const handledelete=(e,id)=>{
   
     
     let newTodos= todos.filter(item=>{
      return item.id!=id;
     })
      
     setTodos(newTodos)

savetolocals();

   }
  const handledit = (e, id) => {
  let todoss = todos.filter(item => item.id === id);
  setTodo(todoss[0].todo);  // Set the input value with selected todo
  let newTodos = todos.filter(item => item.id !== id);
  setTodos(newTodos);   
  savetolocals();    // Remove it from the list so it can be re-added after edit
}


   const handleadd=()=>{
    setTodos([...todos,{id:uuidv4(),todo,iscompleted:false}])
    savetolocals();

   }
   const handlechange=(e)=>{
    setTodo(e.target.value)
   }
   const handleCheck=(e)=>{
     let id= e.target.name
     let ind=todos.findIndex(item=>{
      return item.id==id;
     })
     let newTodos=[...todos];
     newTodos[ind].iscompleted=!newTodos[ind].iscompleted;
     setTodos(newTodos)
     savetolocals();

   }
  return (
   <>
   <Navbar/>
   <div className="container mx-auto bg-violet-100 p-5 my-5  rounded-xl min-h-[80vh]">
    <div className="addtodo ">
      <h2 className='text-lg font-bold'>Add todo</h2>
      <input type="text" onChange={handlechange} value={todo}className='w-80 bg-violet-200 py-1'/>
      <button onClick={handleadd} className='bg-violet-800 hover:bg-violet-950 px-3 py-1 text-white rounded-md mx-5 font-bold'>Add</button>
    </div>
     
      <h1 className='text-xl font-bold'>Your Todos</h1>
    <div className="todos ">
     {
      todos.map((item)=>{
        return ( <div className="todo flex justify-between w-[1/2] my-2">
        <input type="checkbox" value={item.iscompleted} name={item.id} onChange={handleCheck}/>
        <div className={item.iscompleted?"line-through":""} > {item.todo}</div>
        <div className="buttons" key={item.id} >
          <button onClick={(e)=>handledit(e,item.id)} className='bg-violet-800 hover:bg-violet-950 px-3 py-1 text-white rounded-md mx-1 font-bold'>Edit</button>
          <button onClick={(e)=>handledelete(e,item.id)}  className='bg-violet-800 hover:bg-violet-950 px-3 py-1 text-white rounded-md mx-1 font-bolds'>Delete</button>
        </div>

      </div>)
      })
     }
    </div>made wrong  
   </div>
   </>
  )
}

export default App 