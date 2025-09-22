import React, { useState, useMemo, useEffect, useCallback } from "react";
import ReactDOM from "react-dom/client";


function App(){

    const [Count, setCount] = useState(0);
    const [number, setnumber] = useState(" ");
   // const [result, setresult] = useState(null);


    function Fibonacci(n){  // here this is called as Recursive code , it is based on the concept of recursion. it's time complexity is 2^n,
        if(n<=1)            // which is very high. by using this we can't get the result of large number. the page will become unresponsive if we use this.
            return n;
        return Fibonacci(n-1) + Fibonacci(n-2); // here if write this function outside the App() function then also it will work smoothly, there
        // it won't be created every time when the component is re-rendered. it will be created once when the component is moounted. this is a best
        // method to make the function as independent.
    }
    

    const result = useMemo(()=>Fibonacci(number),[number]); // here if there is no change in the number, then the Fibonacci(number) function is not called
    
    // here we can also use the usecallback() hook to save it from unessesarily calling the function.

    // useEffect(()=>setresult(Fibonacci(number)),[number]); here if we use the useEffect() then it will run at last after executing the complete
    // code. when the number is changed then it call the setresult(Fibonacci(number)) function. this setresult(Fibonacci(number)) will assign the
    // result of Fibonacci(number) to the result state variable. and call the App() function again to update the ui. by this an extra render
    // is occuring. but if we use the useMemo() hook this extra render won't occur. this is the benefit of using the useMemo() hook.

    // here if we enter the increment or decrement button after calculating the fibonnacci of large number then the setCount() will increase
    // the count by 1 and it calls the main function (i.e App()) ,here again the fibannacci of large number will be calculated , by this the page
    // will work very slowly and the count is incremented slowly when we enter the increment button due to this reason. so to solve this problem
    // we use the useMemo hook.


    return(
        <>
        <h1>Counter is: {Count}</h1>
        <button onClick={()=>setCount(Count+1)}>Increment</button> 
        <button onClick={()=>setCount(Count-1)}>Decrement</button>

        <div>
            <h2>Fibonacci number is: {result}</h2>
            <input type="number" value={number} onChange={(e)=>setnumber(e.target.value)}></input>
        </div>
        </>
    )

}






ReactDOM.createRoot(document.getElementById('root')).render(<App/>);