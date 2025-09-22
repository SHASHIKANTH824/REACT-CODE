import React from "react";  // here by entering this "import React from "react";" and "import ReactDOM from "react-dom/client";" also the code
// present in app.js won't work because this import and export are the part of latest javascript, so we have to say to the browser that this
// is not the normal javascript , it's type is "module". so write "type:module" in the html file in the script file . sometimes this will also
// not works , so at this time we have to enter the "npx parcel index.html" , this will optimize the code and creates the server in the 
// terminal to serve the application. here we can close it by entering the "ctrl+c". And to make the production ready code we have to
// enter the "npx parcel build index.html" 
// sometimes this also won't , so to avoid this remove the main file from the package.json
import ReactDOM from "react-dom/client";  
const element =  React.createElement('h1',{id:"first", className:"rahul", style:{backgroundColor:"blue",fontsize:"30px",color:"pink"}},"Hello Coder");
const element1 =  React.createElement('h2',{id:"second", className:"rahul", style:{backgroundColor:"black",fontsize:"30px",color:"pink"}},"bhayya");
const div1 = React.createElement('div',{},[element,element1]);
reactroot.render(div1); 

// JSX: javascript XML

const newelement = <h1>HELLO CODER</h1>
const reactroot = ReactDOM.createRoot(document.getElementById('root'));
reactroot.render(newelement); 

// here to write multiple lines then we have to wrap up all those lines into a single element , like div tag
const newelement1 = (  // here without brackets also the code will run , but it won't be in readable format .
       <div>
          <h1>HELLO CODER</h1>
          <h2>ARMY</h2>
       </div>
)

// here without any tag also we can wirte multiple lines of code , just wrapping code between "<> , </>"
const newelement2 = ( 
    <>
      <h1 className="one" id="two">HELLO CODER</h1> 
      <h2>ARMY</h2>
    </>
)

// here we can also give id and class to the element , but we have to enter the class as classname in the jsx format.

// here we can write the javascript expression also inside the jsx format , but we have to write it inside the curly braces "{}".
// But we cannot wirte the javascript statement (ex: let a = 10;) inside the jsx code. 
//  if(x>5){
//       console.log("ram"); this "if" is known as the statement. 
// }
// expression is that which produces the output (result produce hona chahiye) , but statement won't prouduces the output(ex: let a = 10;)
// here expression should contain the data in the form of string, number, i.e array should also be considered as the expression , but the 
// object is not considered as the expression, i.e arr = [20, 10, "rohit", 203] => expression , obj = {name: "rohit"} => statement .

const names = "rohit";
const obj = {
    age:23,
    salary:60
}

const newelement3 = ( 
    <>
      <h1 className="one" id="two">HELLO CODER {names}</h1> 
      <h2>ARMY {obj.age}</h2>
    </>
)

// here we can also make our own attributes, and in that if we want to send the value in the form of number , then enter number inside the
// curly braces {}, if we keep number inside the qoutes ("") then it will go as the string .

const newelement4 = ( 
    <>
      <h1 className="one" id="two">HELLO CODER</h1> 
      <h2 money={23}>ARMY</h2>
    </>
)

// here if we write the inline css in the JSX, then the style tag will expect the obj to be presented inside it (like- style = {object}), 
// so for this we take outer curly brace and to club all the inner elements we will take another curly bracket (like- {{}} ).

const newelement5 = ( 
    <>
      <h1 className="one" id="two">HELLO CODER</h1> 
      <h2 style={{backgroundColor:"blue",fontsize:"30px",color:"pink"}}>ARMY</h2>
    </>
)

// or we can also write the code as - 
const obj1 = {
    backgroundColor:"blue",
    fontsize:"30px",
    color:"pink",
}

const newelement7 = ( 
    <>
      <h1 className="one" id="two">HELLO CODER</h1> 
      <h2 style={obj1}>ARMY</h2>
    </>
)


// React component:
// 1) class based component: it is used in earlier days and now no one is using it.
// 2) function based component: 
function greet(){
    return <h1>HELLO CODER</h1>
};

function meet(){
    return <h2>ARMY</h2>
}
const newelement8 = greet();
const newelement9 = meet();
// or we can directly render the function-
reactroot.render(meet()); 
// here we can also render the multiple functions by putting them inside the "<> & </>" like
reactroot.render(<>{meet()} {greet()}</>); 
// or
const newelement10 = <>{newelement8} {newelement9}</>
reactroot.render(newelement10);

// There are two types of dependencies: 1) normal dependency , 2) dev dependency
// normal dependency: it is pushed along with the production ready code . inko production me dalna hai.
// examples of normal dependecy: react and react-dom 
// dev dependency: it is used only while writing the code. inko production me dalne ki jarurat nahi hai.
// examples of dev dependency are: parcel, vite, babel
// any package (like: parcel) to come into our file as a dev dependency, then just enter "npm install -D packagename".



// if you are not understanding how to run the project , then go to the "package.json" file and then in that file go to "scripts" .
// in that there will content in the form of keys and values. there will be four values . they are "dev", "build", "lint", "preview".
// in some places the "start" is there in place of "dev". so to run the project just type "npm run start" or "npm run dev" in terminal.
// this "package.json" file contains everything about the project like dependencies,etc... 
// here "dev", "build", "lint", "preview" these are the shortcut methods to run any big code. for example , if you have the big command 
// to run the project , then you can store that big command in small word (like- "dev": "vite",) and you can run that project by typing 
// the "npm run dev" rather than enter that big command.


// new method to call a function in react :
// here function names first letter must have to be capital (like: Greet). the reason behind this is all the HTML tags will start with the
// small letters , so to not mess up with it , we will put the first letter of function name (i.e user defined tag) as capital.
// Here by seeing the first letter it will decide whether it is HTML tag or user defined tag. this is optimising tachnique. 

function Greet(props){  // here props is an object, the all arguments we send will be stored in the props as keys & values 
                        // example name as the key and rohit as the value. here we can give any name inplace of the props.
  return <h1> Ram Ram Bhaiya ji {props.name} {props.age} </h1>
};

const element99 = <Greet name = "rohit" age="30"/> // here " name = "rohit" & age="30" " are the arguments. 