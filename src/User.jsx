import{useState} from 'react';
const User=()=>{

      const[name,setName]=useState("")         // useState syntax  (onChange)
      const[age,setage]=useState("")
      const getname=(e)=>
      {
      setName(e.target.value);
      }
  const getage=(b)=>
  {
      setage(b.target.value);
      }


    return(
        <div>
            <h2>My name is {name}</h2>
            <div>
                <h2>Age is {age}</h2>
            <div>
                <input type="Text" placeholder="enter the name" onChange={getname} />
                <input type="Text" placeholder="enter the age" onChange={getage} />

              </div>
           </div>
         </div>
        );
    }
export default User;