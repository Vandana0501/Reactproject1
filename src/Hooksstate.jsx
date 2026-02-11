import {useState,useEffect} from 'react'
import Props1 from './Props1'
import Props2 from './Props2'

const person={
name:"vandana",
branch:"MCA",
address:"Chamarajnagar"
}

let employee={
ename:"Prajwal",
role:"software developer",
dept:"IT"}
const Hooksstate=()=>
{
    {/*const [data,setdata]=useState("Mysuru"); */} {/*syntax for useState */}

    {/*}useEffect(()=>{
        if(data=="Mysuru")
             setdata("Bangalore")
        else
             setdata("Goa")
             },[])
         */}
         const [data,setdata]=useState(true);
    return (
        <div>
        {data?<Props1 name1={person}/>:<Props2 ename1={employee}/>}
        </div>
        );
    }

export default Hooksstate;