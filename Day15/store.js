import { configureStore } from "@reduxjs/toolkit";
import Cartreducer from "./slice"; // here we can give any name to the default reducer while importing from the slice file.


const stores = configureStore({
    reducer: {
        slice:Cartreducer,
    }
})

export default stores;