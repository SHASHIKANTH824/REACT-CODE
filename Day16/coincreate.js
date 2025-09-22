import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Fetchdata } from "./slicer1";
import CoinCard from "./coincard";

export default function Coin(){
    const dispatch = useDispatch();
    const {data, loading, error} = useSelector((state)=>state.slice1);

    useEffect(()=>{
        dispatch(Fetchdata(20)); // here Fetchdata(10) is the function, not the action. so when the dispatch went to the stores, the stores won't
        // handle it , the "middleware" will handle it. here middleware will call the Fetchdata(10) function. this middleware won't allow the
        // dispatch(Fetchdata(10)) to go into the stores. here this fetchdata(10) will call the createAsyncThunk functon. this createAsyncThunk functon
        // will execute the all dispatch functions. first it will dispatch the pending action, and pending action will go to the stores . the stores will
        // firstly check for the name of the slice but the pending action won't have the slice name, the pending action will look like-
        // {type: 'coin/fetch/pending', payload: undefined} in this there is no slice name. so the stores will forward this pending action
        // to the all slices reducers present in the store. these reducer will know how to handle this {type: 'coin/fetch/pending', payload: undefined}
        // action. this reducers will take the action and it will check in the extrareducers. in extrareducers it will find the pending action
        // and it will run that function. after this the remaining dispatch() function will also be executed in the same manner automatically.
    },[])

    if(loading){
        return <h1>Data is loading</h1>
    }
    if(error){
        return <h1>Error is occurred</h1>
    }
    return(
        <>
        <div style={{display:"flex", flexWrap:"wrap", justifyContent:"center"}}>
            {data.map((value)=><CoinCard key={value.id} Coin={value}></CoinCard>)}
        </div>
        </>
    )
}