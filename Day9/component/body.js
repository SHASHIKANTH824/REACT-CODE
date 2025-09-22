import { useEffect, useState} from "react";
import useFetch from "./usefetch";

function Body(){

    const {generateprofile, profile, noofprofile, setnoofprofile} = useFetch(); // here the values returned from the useFetch hook are destructured and assigned to
    //  variables.

    {/** 
    const [profile, setprofile] = useState([]);
    const [noofprofile, setnoofprofile] = useState("");  here if type in search bar, it won't take anything because we given a empty string. but after using the 
        onchange in the input field, it will take the value we enter in the search bar. 

    async function generateprofile(count){
        const random = Math.floor(Math.random()*10000);
         const response = await fetch(`https://api.github.com/users?since=${random}&per_page=${count}`);
        const data = await response.json();

        setprofile(data);
    }


    useEffect(()=>{
        generateprofile(10); // here if you don't pass the value in generateprofile() then the value of count will be undefined, it means the
        // the per_page is defined as the undefined (i.e per_page=${count} as the per_page=undefined ), here github will not allow the page=undefined, so it will assing 
        // the default value 30 to the page , and our page displays the first 30 users.
    },[])

    */}


    return(
        <div className="but">
                <input type="number" className="input" placeholder="search here" value={noofprofile} onChange={(e)=>setnoofprofile(e.target.value)}></input> {/* here
                the react is manipulating the input field and changing the value of state variable noofprofile.  */}
                <button className="button" onClick={()=>generateprofile(noofprofile)}>search profile</button>
            
        <div className="profile">
            {
            profile.map((value)=>{
                return (<div key={value.id} className="cards">
                    <img src={value.avatar_url}></img>
                    <h2>{value.login}</h2>
                    <a href={value.html_url} target="blank">profile</a>
                </div>)
            })
            }
        </div>
        </div>
    )

}

export default Body;