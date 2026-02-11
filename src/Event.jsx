import {useState,useEffect} from 'react'
const Event=()=>
{
    const [screensize,setScreensize]=useState(
        {Width:window.innerWidth,
        Height:window.innerHeight
        })


    const updatesize=()=>
    {
        setScreensize({
            Width:window.innerWidth,
            Height:window.innerHeight

            })
        }
useEffect( ()=>{

    window.addEventListener("resize",updatesize)
    },[])

    return(

       <div>
           <h2>Width:{screensize.Width}px</h2>
           <h3>Height:{screensize.Height}px</h3>
           </div>
        )
    }
export default Event;