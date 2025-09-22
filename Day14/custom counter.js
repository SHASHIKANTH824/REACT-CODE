import { useState } from "react";
import { useDispatch } from "react-redux";
import { Increment, Decrement, Customcounter } from "./slicer1";

export default function Counter(){

    const [number, setnumber] = useState(""); // here the state variables used everywhere, create them only in the global store, and the 
    // state variables used locally, create them locally only.
    const dispatch = useDispatch();

    function handlehook(){
        dispatch(Customcounter(Number(number))); // here this number is known as the playload, which is present in the actions. playload is nothing but
        // the arguments we pass into the function. here this Customcounter() will look like {type: slice1\Customcounter, playload: number}. here
        // this will go into the stores when we dispatch it. Here the number we are passing will go like the string as arguments, so convert
        // it into the number by using "Number(number)".
        setnumber(""); // to clear the input box after submit we written this.
    }

    return(
        <>
        <input type="number" value={number} onChange={(e)=>setnumber(e.target.value)}></input>
        <button onClick={handlehook}>submit</button>
        </>
    )
}