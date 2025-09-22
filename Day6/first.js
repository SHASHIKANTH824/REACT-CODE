import React, {useEffect, useState} from "react";
import ReactDOM from "react-dom/client";

function Main(){

    let [color, setcolor] = useState("black"); // here when we click on the button , the setcolor() function will be called, here this setcolor()
    // function will allocate a updated color value inside the useState() and this setcolor() function will be called again. so after calling
    // the whole code will be run again and the backgroundcolor will be updated. this setcolor() function will re-render the whole code.
    // here re-render means to call the function again.
    // here this setcolor() function will work two times when you click on the same button two times, but third time it won't work , i.e when
    // you click on the same button third time, the setcolor() won't call the Main() function again (i.e it won't re-render). this will be 
    // happen only with the primitive data type only, but with object it won't happen like this. incase of object it will call the function 
    // only first time when you click on the same button twice. the reason behind this is , by allowing the setcolor() to call the main() function
    // only first time when you click on the same button twice for primitive data type , the overhead of the function is increasing incase of 
    // primitive data. so to avoid this overhead, the setcolor() function will call the main() function two times when you click on the same button
    // but third time it won't allow the setcolor() function to call the main() function.

    useEffect(()=>{
       document.body.style.backgroundColor = color; 
    },[color]) // "[color]" is known as the dependency array. if this is emmpty , then useEffect function won't run at all, it will run only first time
    //  when the whole code is rendered. the dependency is must if we give the closed brackets []. here if we didn't give the closed brackets [],
    // then the useEffect() function will run everytime when the Main() is called.
   // here the useEffect() function will run at last after all lines in code is completed executing (after completing the rendering the code).
   //  here this useEffect() function will check the color value, if the color value is not upadated or changed then it won't run the code
   //  inside the useEffect() function.

    return (
        <>
          <h1>Background color change</h1>
          <div className="but">
             <button style={{backgroundColor:"red"}} onClick={()=>setcolor("red")}>red</button> 
             <button style={{backgroundColor:"blue"}} onClick={()=>setcolor("blue")}>blue</button>
             <button style={{backgroundColor:"orange"}} onClick={()=>setcolor("orange")}>orange</button>
             <button style={{backgroundColor:"green"}} onClick={()=>setcolor("green")}>green</button>
             <button style={{backgroundColor:"pink"}} onClick={()=>setcolor("pink")}>pink</button>
          </div>
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Main/>) 
 