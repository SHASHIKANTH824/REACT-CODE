import { useSelector } from "react-redux";

export default function Header(){

    const count = useSelector((state)=>state.slice.count)
    return(
        <div style={{display:"flex", justifyContent:"center", gap:"20px"}}>
            <h1>Swiggy</h1>
            <h1>Cart({count})</h1>
        </div>
    )
}