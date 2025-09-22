import React, {useState} from "react"
import ReactDOM from 'react-dom/client'

function Counter(){
    let [count, setcount] = useState(0); // here the usestate returns a array, this array consists of the current state value and a function.
    // if any value is updated in ui then the state is updated in the usestate and the function present in usestate array is called in the
    // increment function and the decrement function. this setcount() function will render the updated value in the ui. this is only known as
    // the usestate hook. this setcount() function will update the value of count in all places where it is used. here in the function name
    // put set after the name we given to store the value(like- count is value and the setcount is the function name).

    function Incrementnumber(){
        count++;
        setcount(count);// here we can also give the value directly inside the setcount() function as "setcount(count++);"
        // here this usestage hook will work as - firstly the value present in the usestage() will be assingned to the declared variable (count),
        // and comes down and executes all lines. when the user clicks on the increment button or decrement button, it will go to increment or decremnt function, 
        // there it will see the setcount() function, after seeing it will execute the all lines below it and it will call the counter() function again , after the
        // counter() function is called it will execute the complete code again and the count value will be updated everywhere.
        //  here the setcount() function will update the value inside the usestage(1),  
       // document.querySelector('h1').innerText = `count is:${count}`;
    }

    function Decrementnumber(){
        count--;
        setcount(count);
        // document.querySelector('h1').innerText = `count is:${count}`;  here this is known as the DOM manipulation, the react will do this
        // dom manipulation . we should just focus on the user interface. React will handle the DOM manipulation.
    }

    return(
        <div className="first">
          <h1>count is: {count}</h1>
          <button onClick={Incrementnumber}>Increment</button>
          <button onClick={Decrementnumber}>Decrement</button>
        </div>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Counter/>) 
// here we can also render the counter function as "<Counter></Counter>".

// here we should put the first letter as capital in the function name. 

