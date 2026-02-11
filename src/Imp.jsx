import {useState} from 'react'      // counter app
const Imp=()=>{

    const [num,setNum]=useState(0);

    const increment=()=>{
        setNum(num+1)
        }
    const decrement=()=>{
        if(num>0)
        setNum(num-1)
       }
   const reset=()=>{
       setNum(0)
       }


   return(

       <div>
           <h1>{num}</h1>
           <button onClick={increment}>+</button>
           <button onClick={decrement}>-</button>
           <button onClick={reset}>reset</button>
           </div>

       )
   }

export default Imp;