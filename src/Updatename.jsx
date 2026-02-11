import{useState} from 'react';
const Updatename=()=>{

      const[name,setName]=useState("")
      const[name1,setName1]=useState()
      const getname=(e)=>
      {
      setName(e.target.value);
      }
  const getupdatedname=()=>
  {
      setName1(name)
      }

    return(
        <div>
            <h2>My name is {name1}</h2>

            <div>
                <input type="Text" placeholder="enter the name" onChange={getname} />
                <button onClick={getupdatedname}>submit</button>

              </div>
           </div>

        );
    }
export default Updatename;