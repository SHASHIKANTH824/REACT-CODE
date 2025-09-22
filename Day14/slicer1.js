// creation of slice:

import { createSlice } from "@reduxjs/toolkit";


const reactslicer = createSlice({  // here this "createSlice({})" will return the object. 
    name: 'slice1', // here this is the name of the slice we created.
    initialState: {count:0}, // this is the intial state of the state variable. here we can also create the intialstate as "intialstate = {count=0}" 
    // outside the createslice({}) and in the createslice({}) replace "initialState: {count:0}" with "initialState" .
    reducers: { // these reducers are the functions present in the slice
        Increment: (state)=>{state.count=state.count+1}, // here state is the intialstate. this state will be updated and bring the latest value.
        // in olden days we don't write the code in this format. we write the code as "Increment: (state)=>{ Return{...state, count:state.count+1}}".
        //  here the state contains the multiple keys:values as {count:0, value:2 (this value holds the previous values of count), loggedinuser: true}. 
        // so to update only the count value we wrote "count:state.count+1" in olden days. In this the old value of count is removed and the new value of
        //  count is added. here first we opens the object by using the spread operator (...state) and then we will do changes and returns the new object 
        // with updated values. this is the method followed ealier. But now the this method is not followed. The "Immer" changed this method.
        // now there is no need of returning the new object. Immer will creates the new draft of the object (i.e intialstate) and passes this
        // duplicate object . the changes will be made on this duplicate object. the Immer will look at the changes made in the duplicate object
        // and returns the new object with updated values. Here the Immer will do the work we are doing earlier. so we don't need to return the new object
        // The Immer will do the changes made in duplicate object on the original object. so we will write the code like "(state)=>{state.count=state.count+1}"
        // now-a-days. this is the work of immer. if we write written like- "(state)=>{ return state.count=state.count+1}" then it will give the errror
        //as new object return karo pure or draft diya hai usko update karo. so should't write the return while writing the code as "(state)=>{state.count=state.count+1}"
        // here we also should't write the code as "(state)=> state.count++" because here also it is returning automatically. here use old method or 
        // use the new method, but don't write the return in the new method. by putting the curly braces {} , nothing wil be returned and the
        // {state.count=state.count+1} will be treated as the expression and it won't be returned.
        Decrement: (state)=>{state.count=state.count-1},
        Reset: (state)=>{state.count=0},
        Customcounter: (state,action)=>{state.count+=action.payload}, // here the playload is the number we passed as the argument.
    }
})


export const {Increment, Decrement, Reset, Customcounter} = reactslicer.actions; // here this actions contains many properties like- actions: {type: "slice\increment", 
// playload:undefined} and to see those properties just enter the "console.log(reactslicer)" in the first.js and export this from this slicer1.js and import it in 
// the first.js. here whenever we create the reducer function then automatically it creates the actions part of that reducer. here this reducer
// creates the actions part because to know the functions like- Increment, Decrement, Reset belongs to which slice. multiple slices can have the
// same name for the functions, so we can find the function belong to which slice with the help of actions. this actions will convert the function
// into this {type: "slice\increment", playload:undefined} format. whenever we dispatch, this will come to the store and then it will see this 
// actions and find that the function belongs to which slice.

// In state variables and while using the useEffect hook, the state variable is stored in the form of the object. so when there is updation in the state variable,
//  i.e when the state variable is updated then the old reference of the state variable is removed and the new reference of the state variable is assigned. 
// when this reference is changed then only the useEffect and other hooks will be called or start working. the changes in object and array etc is known or found 
// when there reference is changed.

export default reactslicer.reducer;