// creation of the store: here in store we have to match the slice and reducer. here this store access will be present with everyone. so they
// can check the name of the slice here becoz to not create the another slice with same name. we attach the created slices with the store.

import { configureStore } from "@reduxjs/toolkit";
import slice1reducer from "./slicer1";

const stores = configureStore({ 
    reducer:{ // here we have to write the slice name we created as key and the reducer name as the value.
        slice1: slice1reducer,
    }
})

export default stores;

