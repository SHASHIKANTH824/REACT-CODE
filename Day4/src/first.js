import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import Card from "./component/card";
import Header from "./component/header";
import Footer from "./component/footer";
import arr from "./utils/dummy"

// here we can change the name the of any attribute using "as" like "import Header as head from "./component/header";" .

// there is no rule of creating all this folders (src, components, utils). react doesn't say anything like this. for code readebility purpose
// we will create this folders.




function App(){
 
    let [A, setA] = useState(arr);
    function sort(){
        A.sort((a,b)=>a.price-b.price);
        console.log(A)
        setA([...A]); // here arr stores the reference of arr as value in stack, so when we click on button no action will be made. here the data
        // present inside the arr won't come , the reference of arr will come. here usestage function will check only the stack memory and 
        // in stack memory only reference of arr is stored. so the reference of arr won't change, the setcount also won't update the value. 
        // so to solve this problem we will create the clone of arr by using the spread operator as [...arr]
      } 

      function priceabove499(){
        const B = arr.filter((value)=>value.price>499);
        setA(B);
      }

    return(<>

        <Header/>

        <button onClick={sort}>sort by price</button>
        <button onClick={priceabove499}>above 499/-</button>

        <div className="middle" style={{display:"flex", flexWrap:"wrap", gap:"10px"}}>
            

         {/*   <Card name="T-shirt" offer="45-65% off" />
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>
            <Card name="T-shirt" offer="45-65% off"/>   
            <Card name="T-shirt" offer="45-65% off"/>   this is lengthy method , so we use "map" */}  

            {
                A.map((value,index)=> <Card key={index} name={value.name} offer={value.offer} price={value.price}/>)  // here this "map" method will give
                //  an array of all cards (like: [<Card/>, <Card/>, <Card/>,]). here don't use the for loop, it won't works. 
                // here in jsx we can take array, it will understand everything including the jsx element, react element, string, number, 
                // HTML etc.... but obj( object) shouldnot be present.
                // here we wrote "key={index}" in card because to make the code optimized , i.e if 100 cards are there then we have to give
                // the 100 keys to 100 cards, by this the rendering process will become very fast and our code also optimized.
            }

        </div>


        <Footer/>


        </>
    )
}




const root =  ReactDOM.createRoot(document.getElementById('root'))

root.render(<App/>)


// component and modules are samething. above we created card function , header function , footer function are known as components or modules.
// here we create the new folder for the components and a new source file for the main javascript code. and inside the component file we 
// we will save all components code.

// here we can write extension of javascript file as .jsx , there will be no issue. here "jsx means javascript xml"
// here we will put the dummy data and images all this stuff inside the utils folder. 