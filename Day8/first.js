import React, {useCallback, useEffect, useState} from "react";
import ReactDOM from "react-dom/client";


function Passwordgenerator(){

    const [password, setPassword] = useState("");  // here the setpassword, setlength, setnumber, setcharacter are created only first time (i.e it will be created only 
    // one time) and they are stored in the heap and in the stack they are also stored as reference only. so, whenever these functions are called again then the
    //  reference is taken to allocate the memory in the stack. but the password, length, number, character are created multiple times in the stack whenever the 
    // Passwordgenerator() function runs.
    const [length, setLength] = useState(8);
    const [number, setnumber] = useState(false);
    const [character, setcharacter] = useState(false);

    const generatepassword = useCallback(()=>{

        let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
        if(number){
            str += "0123456789"
        }
        if(character){
            str += "!@#$%^&*()_+<>{}[]:'?/"
        }

        let pass = "";
        for( let i=0; i<length; i++){
            pass += str[Math.floor(Math.random()*str.length)]
        }

        setPassword(pass);

    },[length,number,character])


    useEffect(()=>{
        generatepassword();
    },[generatepassword]) // here if there is any change in the length, number or character then the  generatepassword(); is called.
    // here in dependency array we can also give the "generatepassword" because whenever there are changes in length, number, or character ,
    // then the usecallback hook will create the generatepassword newly (i.e the generatepassword function will get new memory allocation), so when the 
    // generatepassword() function's memory allocation is changed then the useEffect hook will workout.

    // here if we openly call the generatepassword function then it will be call multiple times and go into infinite loop, because the everytime
    // when the generatepassword() is called then the setpassword(password) function present inside the generatepassword function is executed 
    // and this setpassword(password) function will update the value in useStat() and execute the complete code again, i.e it will call the passwordganerator()
    // function again and again and this will go into infinite loop. so to solve this problem we use the useEffect() hook.

    return (
        <>
        <div className="counter">

            <h1 className="one">{password}</h1>

            <input type="range" min={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}></input> {/* here e is the special object of javascript
            whenever there change in scrollbar (range) then this e object will note it and setlength() will allote this value to the usestate() */}
            <label>length({length})</label>

            <input type="checkbox" defaultChecked={number} onChange={()=>setnumber(!number)}></input>
            <label>Number</label>

            <input type="checkbox" defaultChecked={character} onChange={()=>setcharacter(!character)}></input>
            <label>character</label>
        </div>
        </>
    )
}
    
ReactDOM.createRoot(document.getElementById('root')).render(<Passwordgenerator/>) 
     
