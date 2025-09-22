import { useState } from "react";

export default function Add({value}){
    const [count, setcount] = useState(0);// here if we click on the button then only specified value will be increased and that part of the 
    // only will be re-rendered , whole code won't be re-renderd always when we click on the button, only specified code for that button will
    // only be re-rendered. this will happen in javascript also.
    return(
        <>
        <h1>{value}: {count}</h1>
        <button onClick={()=>setcount(count+1)}>increament</button>
        </>
    )
}