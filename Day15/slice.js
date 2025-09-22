import { createSlice } from "@reduxjs/toolkit";

const Foodslicer = createSlice({
    name: "slice1",
    initialState: {count:0},
    reducers:{
        additems: (state) =>{state.count++},
        removeitems: (state) =>{state.count--},
    }
})

export default Foodslicer.reducer;
export const {additems, removeitems} = Foodslicer.actions; 
