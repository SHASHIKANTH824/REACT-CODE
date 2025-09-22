{/**

import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurant(){
   
    const [RestData, setRestData] = useState([])

    useEffect(()=>{
    
     async function fetchData() {
        // this is the format of using the proxy server
        const proxyServer = "https://cors-anywhere.herokuapp.com/"
        const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
        const response = await fetch(proxyServer+swiggyAPI);
        const data = await response.json();
        setRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
     }

     fetchData();
    },[])



    // proxy server link: https://cors-anywhere.herokuapp.com/

    {/*here when the swiggy fetches the data from the swiggy server, the data will be fetched and data will come to the swiggy site
        and browser will allow it, but if we create the clone of swiggy and fetches the data from the swiggy server then the 
        data will be fetched but it won't be displayed and an error will occur as "cross origin" becoz the browser won't allow you to show that
        data. here in the header section the cross origin will be present. if this crossorigin doesn't match with the server side then
        the browser will doesnot allow the fetched data to show. this is known as cors policy. so to solve this problem we use an 
        intermediate server. this intermediate server will bring the data from the swiggy server and do some modifications and bring it
        to us. the link of this intermediate (proxy) server is - " https://cors-anywhere.herokuapp.com/ " 


    // console.log(RestData);
   
    // Shimmer Effect 
    if(RestData.length==0)
       return <Shimmer></Shimmer>

    return (
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            
            {
                RestData.map((restInfo)=><RestCard key={restInfo?.info?.id} restInfo={restInfo}></RestCard>)
            }

        </div>
    )

}

 */}

import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurant(){
   
    const [RestData, setRestData] = useState([])

    useEffect(()=>{
    
     async function fetchData() {
        
        const proxyServer = "https://cors-anywhere.herokuapp.com/"
        const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
        const response = await fetch(proxyServer+swiggyAPI);
        const data = await response.json();
        setRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
     }

     fetchData();
    },[])

    // console.log(RestData);
   
    // Shimmer Effect 
    if(RestData.length==0)
        return <Shimmer></Shimmer>

    return (
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            
            {
                RestData.map((restInfo)=><RestCard key={restInfo?.info?.id} restInfo={restInfo}></RestCard>)
            }

        </div>
    )

}