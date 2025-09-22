import React, {useEffect, useState} from "react";
import ReactDOM from "react-dom/client";
import Colorful from "./component/colorful";

function Main(){

   let [count, setcount] = useState(0);

    return (
        <>
        <div className="counter">
            <h1>counter is: {count}</h1>
            <button onClick={()=>{setcount(count+1)}}>Increment</button>
        </div>
        <Colorful name="funny"></Colorful>   {/*here the colorful function is called everytime when the main function is called, so to prevent
         this we use the React.memo hook. here if the value of props (i.e name) is changed then only the colorful function is called.*/}
        </>
    )
}
    
ReactDOM.createRoot(document.getElementById('root')).render(<Main/>) 
     
