import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function Github(){

    const {name} = useParams(); // here this useparams will return the name from the url(i.e we entered in the url). this will store it as the object
                                // like:{name:rohit}, so we need to destructure it to get the name.
    const [profile, setprofile] = useState(null);

    async function fetchuser() {
       const response = await fetch(`https://api.github.com/users/${name}`);
       const data = await response.json();
       setprofile(data);
    }

    useEffect(()=>{
        fetchuser();
    },[])

    return(
        <>
        <h1>My github priofile</h1>
        <div>
            <img src={profile?.avatar_url}></img> 
            <h2>{profile?.login}</h2>  {/*here we use the question mark in "profile?.login" because if the profile exists with that name only 
             the page will show otherwise it won't show anything. if we don't use this question mark then the page will give error because we given
             the state as null and the useEffect will run at the end, so the profile.avatart_url will take the null and it will give the error. so use ? mark.*/}
        </div>
        </>
    )
}