import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// here in the actions like-({type: 'coin/fetch/fulfilled', payload: data}) there will be no slice name. This is not the error in the react.
//if there is slice name, then it will goo to the particular slice only but here it is going to the all slices present in the store. but
// this is not the bug, they intentionally created like this because if multiple slices need that data then all can access it , but if we
// attach the slice , then it will go to that particular slice only. so to solve this problem we didn't write the slice name to the action
 

const Fetchdata = createAsyncThunk(
    'coin/fetch', // here this is the creation of the action type. it will look like- {type: "coin/fetch"}.
    async (args,thunkAPI)=>{ // here the args are the arguments passed to the Fetchdata function and thunkApi will create the all dispatches.
        // here we can give any name to this thunkApi.
        try{
           const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`);
           const data = await response.json();
           return data; // here this returned data will go into the payload of the action. 
        }
        catch(error){
            return rejectwithvalue(error.message);
        }
    }
)

{/*here this "createAsyncThunk" will create the dispatches automatically. they are-
   {type: 'coin/fetch/pending', payload: undefined} here first dispatch it will create will be the pending dispatch when we call the function.
   {type: 'coin/fetch/fulfilled', payload: data}
   {type: 'coin/fetch/rejected', payload: "error_message"} these all created by the thunApi.*/}


const slice1 = createSlice({
    name:'slice1',
    initialState: {data:[], loading:false, error:null},
    reducers:{},
    extraReducers: (builder)=>{ // here builder is the object. here we use the extrareducer because we are doing the fetch operation which is
        // the asynchronous task. so we can't do it in reducers. 
        builder
        .addCase(Fetchdata.pending, (state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(Fetchdata.fulfilled, (state,action)=>{
            state.data = action.payload;
            state.loading = false;
        })
        .addCase(Fetchdata.rejected, (state,action)=>{
            state.error = action.payload;
            state.loading = false;
        })
    }
})


export default slice1.reducer; // here export default will be present only one in the file.
export {Fetchdata};