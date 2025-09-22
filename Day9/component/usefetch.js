import { useEffect, useState} from "react";

// here we can also create our own hooks. for this we have to write the code in the new page and we have to return the values we want.
// the advantage of creating this hook is anyone can use this hook in any component of the project.


// the flow of this useFetch hook is - firtly the body function will be run, there the useFetch() is called , so it will come to this usefetch.js
// file then start executing the all lines and here the useEffect() will run at last, so the empty array will go into the profile and empty string
// will be go into the noofprofile and it will return this empty values to the body.js file and there it will be destructured and complete code
// will be rendered. here the useEffect hook will run at last after completion of rendering process of complete code, so the generateprofile()
// function will not be called at first, it will run after completion of rendering process of comlete code in all files. so after this the 
// generateprofile() function will be called and all lines are executed, here when the setprofile(data); is called then it will go to body.js file
// and it call body() and the complete function will re-rendered again. here the Body() will be called two times.

export default function useFetch(){
    
    const [profile, setprofile] = useState([]);
    const [noofprofile, setnoofprofile] = useState(""); 

    async function generateprofile(count){
        const random = Math.floor(Math.random()*10000);
        const response = await fetch(`https://api.github.com/users?since=${random}&per_page=${count}`);
        const data = await response.json();

        setprofile(data);
    }


    useEffect(()=>{
        generateprofile(10);
    },[])

    return{generateprofile, profile, noofprofile, setnoofprofile};

}