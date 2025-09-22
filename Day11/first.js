import React, {useState, useEffect, useMemo, useCallback} from "react";
import ReactDOM from "react-dom/client";
import Increment from "./increment";
import Decrement from "./decrement";

function App(){

    
    const [count, setcount] = useState(0);

    return(
        <>
        <h1>Hello coder army</h1>
        <Increment counts={count} setcounts={setcount} ></Increment>  {/* here we this first.js is known as the parent component and the increment.js and decrement.js are known as the child components
                                     here the child can access the parent state variables when state variables are passed as the props. but the one child component
                                     cannot access the another child component's state variables. */}
        <Decrement counts={count} setcounts={setcount} ></Decrement>
        </>
    )
}

// statelifting:
// For example, if you want to decrease the count value in the increment.js when decrement button is clicked, but we can't achieve it beacause
// one child component cannot access the another child component's state variables. so to solve this problem we have to call the decrement 
// function from the increment.js and we have to pass the state variables of the increment function to the decrement function as the props. 
// but if we do like this, then the two decrement buttons will be created and displayed in the ui because here the decrement function is called
// two times one in the first.js and second in the icrement.js . here the decrement.js will became the child of the increment.js and grandchild 
// to the first.js . so we cannot do this process also to achieve our goal. so to solve this problem we use the state lifting concept. 
// we will write the state variables ("const [count, setcount] = useState(0);") in the parent component rather writing in the child components.
// by this the all child components will access the state variables of parent component. this is known as the state lifting concept.


ReactDOM.createRoot(document.getElementById('root')).render(<App/>);