
import { useDispatch, useSelector } from "react-redux";
import { Increment, Decrement, Reset, } from "./slicer1";

export default function Counting(){
    const count = useSelector((state)=>state.slice1.count); // with the help of this "useSelector()" react file will interact with the react-redux (i.e store).
    // this "useSelector((state)=>state.slice1.count);" is also known as subscribe to the event means listening to the event.
    const dispatch = useDispatch();
    return(
        <>
        <h1>counter is: {count}</h1>
        <button onClick={()=>dispatch(Increment())}>increment</button>
        <button onClick={()=>dispatch(Decrement())}>decrement</button>
        <button onClick={()=>dispatch(Reset())}>reset</button>
        </>
    )
}

// here "redux-toolkit" is used to create the store, slice etc... and the "react-redux" is used to import the hooks like- useDispatch(), useSelector() etc...
// here this increment() contains the extra properties also. to know the details of anythimg in the javascript just write the console.log()
// for that and see that by opening the browser console.