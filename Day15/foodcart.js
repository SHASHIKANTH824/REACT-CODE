import { useState } from "react";
import { useDispatch } from "react-redux";
import { additems,removeitems } from "./slice";
export default function Foodcart({value}){
    
    const [incart, setIncart] = useState(false);
    const dispatch = useDispatch();
    
    function handle(){
        if(incart){
            dispatch(removeitems())
            setIncart(false);
        }
        else{
            dispatch(additems())
            setIncart(true);
        }
    };

    return(
        <>
        <h1>{value.food}</h1>
        <h2>{value.price}</h2>
        <button onClick={handle}>{incart?"Remove":"Add"}</button>
        </>
    )
}