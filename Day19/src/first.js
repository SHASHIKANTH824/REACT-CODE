{/** 

import React from "react";
import ReactDom from "react-dom/client";
import Home from "./components/Home";
import RestaurantMenu from "./components/Restaurantmenu";
import Restaurant from "./components/Restaurant";
import { BrowserRouter, Routes, Route } from "react-router";
import SearchFood from "./components/search";
import SecondaryHome from "./components/Secondaryhome";
import {store} from "./stored/Store";
import {Provider} from "react-redux";
import Checkout from "./components/Checkout";

function App(){
    return(
        <div>
        <Provider store={store}>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route element={<SecondaryHome></SecondaryHome>}>
            <Route path="/Restaurant" element={<Restaurant></Restaurant>}></Route>
            <Route path="/city/delhi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
            <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
            </Route>
            <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
        </Routes>
        </BrowserRouter>
        </Provider>
        </div>
    )
}
// here in swiggy , all fetch operations are done in the server side and after loading the data in the server side , it will send all files attched with the
// index.html file to the client side. so we can't find the api from client side. 

// here local state variables will lose it value if it goes into the different route.

ReactDom.createRoot(document.getElementById('root')).render(<App></App>);

 */}

import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Home from "./Components/Home";
import Restaurant from "./Components/Restaurant";
import { BrowserRouter, Routes, Route } from "react-router";
import RestaurantMenu from "./Components/RestaurantMenu";
import SearchFood from "./Components/SearchFood";
import SecondaryHome from "./Components/SecondaryHome";
import { store } from "./stored/stores";
import {Provider} from "react-redux"
import Checkout from "./Components/Checkout";




// Header section: Let's build it

function App(){
    
    return(
       <>
       <Provider store={store}>
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route element={<SecondaryHome></SecondaryHome>}>
        <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
        <Route path="/city/delhi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
        <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
        </Route>
        <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
       </Routes>
       </BrowserRouter>
       </Provider>
       </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App></App>);



// Proxy server "https://cors-anywhere.herokuapp.com/"; 


