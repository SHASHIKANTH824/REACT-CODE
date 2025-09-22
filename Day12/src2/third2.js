import Globalcontext from "./Global";
import { useContext } from "react";

export default function Third(){

     const {count, setCount} = useContext(Globalcontext); // here we destructured the Globalcontext as {count, setCount}.

    return(
        <>
        <h3>money recieved is: {count}</h3>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        </>
    )
}