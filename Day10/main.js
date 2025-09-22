import React, { useState, useRef } from "react";
import ReactDOM from "react-dom/client";


function App(){

    const [Count, setCount] = useState(0);
    let money = useRef(0); // here this useRef() hook will store the value present in it as the object like " {current: 0} ". this will store 
    // the value as the reference and when the App() is re-rendered the reference of the object will be taken, here the value will be updated and
    // stored in current key as the {current: updated value} and when we re-render the function App() function , the updated value of cuurent
    // will be assingned to the money variable and the updated value only displayed in the ui. here to access the updated value we use the
    // money.current because money is the object (like- money = {current: 0} ) which is stored and used as the reference when the App() is re-rendered. 
   
    return(
        <>
        <h1>Counter is: {Count}</h1>
        <button onClick={()=>setCount(Count+1)}>Increment</button> 
        <button onClick={()=>setCount(Count-1)}>Decrement</button>

        <h1>money is: {money.current}</h1>
        <button onClick={()=>{money.current = money.current + 1}}>money+1</button> 
        <button onClick={()=>{money.current = money.current - 1}}>money-1</button>
        </>
    )

}






ReactDOM.createRoot(document.getElementById('root')).render(<App/>);