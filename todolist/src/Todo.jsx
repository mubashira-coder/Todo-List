import  { useState } from 'react'

function Todo() {

     const[Texts,setText]= useState([])
     const[Tasks,setTask]= useState("")

     function Handle(event) {
         setTask(event.target.value)
        
     }
     function Addtask() {
     if (Tasks.trim() !== "") {
        setText(t => [...t, Tasks]);
        setTask("");
    }
}


     function deletetask(index) {
        const uptask=Texts.filter((_,i) => i !== index)
        setText(uptask)

        
     }

  return (
    <>
     <h1> TODO LIST</h1>
      <div>
        <input type="text"
               placeholder='Enter a text..'
               value={Tasks} 
               onChange={Handle}/>

        <button className='add-btn' onClick={Addtask}>Add</button>
      </div>

      <div>
        <ol>
            {Texts.map((text,index) => 
                <li key={index}> <span className='text'>{text}</span>
                <button className='delet-btn
                ' onClick={() => deletetask(index)}> Delete</button></li>
            )}
            </ol> </div>
       
        
    </>
  )
}

export default Todo