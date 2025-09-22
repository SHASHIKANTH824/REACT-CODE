import ReactDOM from "react-dom/client";
import stores from "./stores";
import { Provider } from "react-redux";
import Coin from "./coincreate";


function App(){
    return(
        <Provider store={stores}>
            <Coin></Coin>
        </Provider>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

//ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

// API handling in react: while fetching a data, there will be three stages, they are- 1) pending, 2) fulfilled (resolved), and 3) rejected. 

{/* here if we wnat to fetch the data of github users, then we have to create the three global states for the pending, fulfiiled and rejected
and we have to to fetch the data locally and we have to update it  in the global state. this is one method. like-
function fetchuser(){
    useEffect(async()=>{
        dispatch(Loadingdata(true));
        try{
            const response = await fetch("github user info");
            const data = await response.json();
            dispatch(updatedata(data));
        }
        catch(error){
            dispatch(Errordata("error"));
        }
    })
} 
 here if we write the code like this, then other components will be able to access the date from the global states. but in routing there 
 will be different different paths, so if the path is changed then the component will be changed and the new path can't access this fetched 
 data. so we have to write the complete code in the new path to fetch the data. so to solve this problem we will fetch the data globally,
 we will write the code for fetching the data globally. so to fetch the data globally we will use the "creatAsyncThunk". it will handle all 
 this dispatch() and there is no need of writing the code for dispatch() while using the creatAsyncThunk. we need to just call the function.
 this creatAsyncThunk will handle the all the dispatches and all cases, we just need to call the function. this creatAsyncThunk will also 
 creates the actions.
*/}