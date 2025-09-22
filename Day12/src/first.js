import React, {useState, useEffect, useMemo, useCallback} from "react";
import ReactDOM from "react-dom/client";
import Second from "./second";

function App(){

    
    const [count, setcount] = useState(100);

    return(
        <>
        <h1>Hello bhai</h1>
        <Second counts={count} setcounts={setcount}></Second>
        </>
    )

}


// props drilling:
// here one child have the another child, i.e the first.js have the second.js as child and the second.js have the third.js as the child. 
// so here we are passing the props to the second.js child from the parent first.js and then the second.js is passing the props came from the
// first.js to its child third.js. this is known as the props drilling. here we can pass the parent props to its grand grand children also.
// but there is a problem here , if we have many children then we have to pass the props to every child. many of this child will don't have 
// work with this props, but they still have it . this became the problem of the props drilling. so to solve this problem we use the "useContext hook".


ReactDOM.createRoot(document.getElementById('root')).render(<App/>);