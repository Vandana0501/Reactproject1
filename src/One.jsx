import Demo from './Demo.jsx'
const Two=()=>{               // component inside another component is called nested component
    return(
        <div>
        <h2>Nested component</h2>
        <Three/>
        </div>
         )
     }
 const Three=()=>{
     return(
         <h5>three component</h5>
         )
     }

function One()     // one is a component name
{
    return(
        <div>
        <h2>Hello React</h2>
        <h3>Developer</h3>
        <Two/>
        <Demo/>
        </div>      // when we have more than 1 statement used to write inside div (parent tag) tag
        )
    }
export default One;