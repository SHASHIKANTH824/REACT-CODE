import { configureStore } from "@reduxjs/toolkit";
import slicer1reducer from "./slicer1";

const stores = configureStore({
    reducer:{
        slice1: slicer1reducer,
    }
})

export default stores;