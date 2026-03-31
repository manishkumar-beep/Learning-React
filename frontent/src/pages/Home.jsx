import React, { useState } from 'react'


 

const Home = () => {
  // let counter = 0;
let [counter , setCounter] =  useState(0);



  const addValue =()=>{
   if(counter<20)
{
  setCounter(counter +1)
}
  }
  const removeValue =()=>{
   if(counter>0){
  setCounter(counter -1)
}
  }
 
  return (
    <>
    <div>Home</div>
    <div className="value">Counter Value {counter}</div>
   <div className="btn-container flex gap-5">
     <button onClick={addValue} className='bg-slate-400 p-3 rounded'>Add Value</button>
    <button onClick={removeValue} className='bg-slate-200 p-3 rounded'>remove Value</button>
   </div>
    </>
    

  )
}

export default Home