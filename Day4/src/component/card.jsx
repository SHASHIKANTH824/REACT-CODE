
function Card(props){
    return(
        <div className="card" style={{border:"2px solid black", padding:"2px"}}>
            <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcThMnVVijjO4PNJWsXO4XOUoF9zdH0zDe8n5pvpILqI4bjK0Z2u1ZCBxa40Y4efe9IQQ_c3lEjG745KtZITNlwYDEzTQyH9yPZuK4NkBlBiaFudsw_CJ5eg" height="200 px"/>
            <div style={{textAlign: "center"}}>
                <h2>{props.name}</h2>
                <h1>{props.offer}</h1>
                <h2>shop now</h2>
                <h2>{props.price}</h2>
            </div>
        </div>
    )
}

export default Card; // here we can write the "export default" before the function also like "export default function Card(props){} "