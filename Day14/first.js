
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import stores from "./stores";
import Counting from "./counting";
import Counting from "./counting";
import Counter from "./custom counter";

// Redux: It is a javascript library used for managing application state, particularly in front-end development with frameworks like react.
// this redux will solve the problem of the stage lifting for the passing the props to the lower child's without the help of the context api.
// it will say that create the state in the global level and then you can access it from any component in the application. it says that 
// don't create the state in the local level of the component. this global level creation of state will be done in the "store" (i.e redux store)
// This store is the global object and every component will have the access of this store. by this there is no need of doing the state lifting
// or prop drilling. here we will write all the functions saperately at one place, we don't write the functions in the individual components,
// this is because to prevent the code from the accidental changes, i.e if anyone accidentally change the code in any component then complete
// code will be damaged. so to solve this problem we will write the complete code at one palce, and this place is known as the "Reducer" . if 
// any component want the function then it will call that funtion in the component and the function will be returned from the reducer. This 
// will prevent us from the accidental changes of code. here the same state variable will be used at multiple places, one accidental change
// will  affect the all places. so we use this reducer to prevent our code from this problem. here when we call the function from the component
// then it should be taken to the reducer and then the function will be returned to the component. this work will be done by the "dispatch".
// Dispatch will take this called function to the reducer. syntax for it is "Dispatch(function name)", and this should be called in the 
// component we need to call the function. here in big companies the code will be written by the multiple peoples, so there are high chances 
// of taking the same names for the different state variables written by the different peoples. so if people give same names to the state variables
// then the state variables will be overwritten and the code will be damaged. here if this is done then the store will be confused because 
// it will not know which state variable is being called. this problem will be solved by the "slice". here the store will be divided into the
// multiple slices. each slice will have the unique name. we will put the each state variable and there reducers in the slices separately. so when
// we dispatch the function call from the component , this slice name will also be attached to this dispatch automatically. this will help us
// to know which state variable is called even though they have the same names. here the slice names should be unique.

function App(){

    

    return(
        <Provider store={stores}> {/*here with the help of this provider, the access of stores will be given to everyone*/}
        <Counting></Counting>
        <br></br>
        <br></br>
        <br></br>
        <Counter></Counter>
        </Provider>
    )
        
}
        
        
        
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);