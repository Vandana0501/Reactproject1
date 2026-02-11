import logo from './logo.svg';
import './App.css';
//import One from './One.jsx'      // one is a component name from one.jsx file
//import Day2 from './Day2.jsx'
//import Props1 from './Props1.jsx'
//import Props2 from './Props2.jsx'
import Hooksstate from './Hooksstate'
import Imp from './Imp.jsx'
import User from './User.jsx'
import Updatename from './Updatename'
import Event from './Event'

const person={
name:"vandana",
branch:"MCA",
address:"Chamarajnagar"
}

let employee={
ename:"preethi",
role:"software developer",
dept:"IT"
}

function App() {
  return (
    <div className="App">
   { /* <One/>
      <Day2/>*/}
      {/* <Props1 name1={person}/>*/}
     {/* <Props2 ename1={employee}/>*/}
    {/*} <Hooksstate/>*/}
   {/*} <Imp/>
    <User/>
    <Updatename/> */}
    <Event/>
    </div>
  );
}

export default App;
