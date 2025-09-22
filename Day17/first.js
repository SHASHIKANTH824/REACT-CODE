import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Add from "./add";


{/* const arr = [0,1,2,3]; 
{arr.map((value)=><Add key={value}></Add>)}; here total four Add components will be created and when we click on the button then based
on the key we provided , it will increase the value of count out of four counts, but if we don't provide the key then it won't know 
which count to increase. here each count will have its own state variable. here every state variable is attached to its key. so if
we give the value of key as index, and if we add the new variable at first , then the key value with 0 index will be now allocated to this
new variable and the state attached to the 0 index key also allocated to this newly created variable, all reamining states will also move 
by one position, and but all the state values remains at same place because the state is attached to the keys and here we made the keys 
as index values, so index values won't change, but here the state variables are changing its position. this is the reason why we don't use
the index values to alloacate to the keys. here if we don't give the keys then modern react will automtically gives the keys based on the 
index values.*/}

function App(){

    const [language, setlanguage] = useState(["Ts","Js","C++"]);

    function handleclick(){
        setlanguage(["java",...language])
    }

    return(
       <>
       <div>
        {language.map((value)=><Add key={index} value={value}></Add>)}
       </div>
       <br></br>
       <br></br>
       <br></br>
       <button onClick={handleclick}>Add langauge</button>
       </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);