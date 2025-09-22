import React, {useState, useEffect, useMemo, useCallback, useContext} from "react";
import ReactDOM from "react-dom/client";
import Second from "./second2";
import Globalcontext from "./Global";

function App(){

    const [count, setCount] = useState(0);

    return(
        <>
        <Globalcontext.Provider value={{count, setCount}}> {/* here "<Globalcontext.Provider>" will pass the value(arguments) we give; to the all elements present 
        inside this and children and there children also i.e to the grand children. it means here we called second function, so the value is passed to the second
        function and there children also. the children will access this by using the usecontext hook like- "const {count, setCount} = useContext(Globalcontext);".
        here this is stored as the object. here if we give the only single words like- "{count, setCount}" then the key and value is named as same
        as (count:count, setcount:setcount), here we can give the same name for key and value also as- (count:count, setcount:setcount); or we 
        can give the different names also for key & value. here when we use this "</Globalcontext.Provider>", the old data present inside the globalcontext
        will be removed automatically and new data will be added, i.e ("const Globalcontext = createContext("rohit");") here "rohit" will be removed and the 
        "{count, setCount}" will be added. */}
        <h1>Hello bhai</h1>
        <Second></Second>
        </Globalcontext.Provider> {/* here outside this "</Globalcontext.Provider>" the data(input or arguments) we given will not be passed to children.*/}
        </>
    )

}


// here to solve the props drilling issue, we will use the useContext hook. this will allow us to access the data from the context in any component in the 
// tree(parent & child relation) without passing any props from the parent to the child. here the Global.js file is made and in that file we will
// creat the createcontext and we will store it in any variable and we will export it. here any file i.e from the parent to the child any file can access
// the data from this Global.js file using the useContext hook. 




ReactDOM.createRoot(document.getElementById('root')).render(<App/>);