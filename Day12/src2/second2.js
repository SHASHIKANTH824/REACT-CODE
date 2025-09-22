import Globalcontext from "./Global";
import { useContext } from "react";
import Third from "./third2";

export default function Second(){
     const {count, setCount} = useContext(Globalcontext);
    return(
        <>
        <h2>kaise ho aap {count}</h2>
        <Third></Third>
        </>
    )
}