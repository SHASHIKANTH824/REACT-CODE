import React, { useState, useRef } from "react";
import ReactDOM from "react-dom/client";


function Stopwatch(){

    const [time, settime] = useState(0);
    const [isrunning, setisrunning] = useState(false);
    const intervalref = useRef(null);

    function start(){

    //    setInterval(()=>{
    //        settime(time + 1) here this will take "time = 0" always, and increase the time value by 1 and calls the function again. 
    //                          the time won't be increased more then 1 because the setinterval function is taking the time value as 0 always, and calling the function
    //                          settime(1) after every 1 second. so to solve this problem we use the callback function in the settime() function as "settime(()=>{})"". 
    //    },1000)
    if(!isrunning){
        intervalref.current = setInterval(()=>{
                                    settime(prevtime=>prevtime + 1 );  // here this "prevtime=>prevtime + 1" will take the updated value of time.
                                },1000)
        setisrunning(true);
                            }
// here if we click on the start button multiple times then the multiple setinterval() will be created and every setinterval() will update the time value
// rapidly and the time will increase rapidly and in this case the stop button also won't work properly. we can fix this problem using the if function.
    }

    function stop(){
        if(isrunning){
        clearInterval(intervalref.current); // here this will stop(clear) the setinterval() function. here after clicking on the stop button, the
        // this will stop the setinterval() function but the time will not become zero because the time is already increased and "clearInterval(intervalref.current)"
        // this won't makes the time = 0, it only stopes the setinterval() function.
        intervalref.current = null;
        setisrunning(false);
        }
    }

    function reset(){
        clearInterval(intervalref.current);
        intervalref.current = null;
        settime(0); // here this will make the time = 0 and re-renders the function.
    }

    return(
        <>
        <h1>Stopwatch is: {time}</h1>
        <button onClick={start}>start</button>
        <br></br>
        <br></br>
        <button onClick={stop}>stop</button>
        <br></br>
        <br></br>
        <button onClick={reset}>reset</button>
        </>
    )
};



ReactDOM.createRoot(document.getElementById('root')).render(<Stopwatch/>);