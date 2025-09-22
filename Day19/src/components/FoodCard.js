{/**

export default function FoodCard({foodData})
{


    return(
        <div className="flex-none">
        <a href={foodData?.action?.link}> {/*here we put ? becoz if the property is not exist then it will check for next item automatically
        <img className="w-40 h-50 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId}></img>
        </a>
        </div>
    )
}

 */}



export default function Foodcard({foodData})
{


    return(
        <>
        <a href={foodData?.action?.link}>
        <img className="w-40 h-50 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId}></img>
        </a>
        </>
    )
}