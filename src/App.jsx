import { useEffect, useState } from "react";

function App () {

  const [counter,setCounter] = useState(0)
  const [data,setData] = useState(0)

  useEffect(()=> {
      // callOnce();
      counterFunction();
  },[counter])


function counterFunction() {
  console.log("counter function", counter);
}

  function callOnce () {
    console.log("callOnce function called");
  }

  return (
    <div>
      <h1>useEffect Hook</h1>
      <button onClick={()=>setCounter(counter+1)}>Counter {counter} </button>
      <button onClick={()=>setData(counter+1)}>Data {data} </button>
    </div>
  ) 
}

export default App;

//Syntax:- useEffect(pass function as parameter, dependency)

// useEffect(()=> {
//   //Write your Code

// },[state or props])

// Handling Dependancy
// Basic use of useEffect:- Prevent Extra rendering of component on state
// useEffect(()=> {
//   //call every time
// })

// useEffect(()=> {
//   //call only once
// },[])

// useEffect(()=> {
//   // call on changing both state
// },[state1,state2])

// useEffect(()=> {
//  //call on changes props
// },[prop1, prop2])