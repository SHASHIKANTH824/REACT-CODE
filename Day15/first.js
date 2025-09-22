

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import Header from "./header";
import Card from "./card";
import {Provider} from "react-redux";
import stores from "./store";

function App(){

    

    return(
        <Provider store={stores}>
            <Header></Header>
            <Card></Card>
        </Provider>
    )
        
}
        
        
        
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);