import { useState } from "react"
import Foodcart from "./foodcart";

const fooditems = [
    {id:1, food:'pizza', price:"200"},
    {id:2, food:'pizza', price:"200"},
    {id:3, food:'pizza', price:"200"},
    {id:4, food:'pizza', price:"200"},
    {id:5, food:'pizza', price:"200"},
    {id:6, food:'pizza', price:"200"},
    {id:7, food:'pizza', price:"200"},
    {id:8, food:'pizza', price:"200"},
    {id:9, food:'pizza', price:"200"},
    {id:10, food:'pizza', price:"200"},
]

export default function Card(){

    return(
        <div style={{display:"flex", justifyContent:"center",flexWrap:"wrap", gap:"20px"}}>
            {fooditems.map((value)=>{
                return(
                    <div key={value.id} style={{border:"solid", gap:"10px", padding:"20px"}}>
                        <Foodcart value={value}></Foodcart>
                     {/*<h1>{value.food}</h1>
                        <h2>{value.price}</h2>
                        <button onClick={handle}>{incart?"Remove":"Add"}</button> here in this if the incart is true, then the Remove will
                        be displayed otherwise Add will be displayed. but here if one button is clicked then remaining all buttons will be changed 
                        automatically because here only one inCart is created for all the buttons. so to solve this problem we will write thhe
                        complete code in the new file and export it here.*/}
                    </div>
                )
            })}
        </div>
    )
}