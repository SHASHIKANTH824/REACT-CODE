
// in version-6 of there is react-routerdom hotatha, abb vo hat chuka hai. ab react-router (version-7) aya hai. in version-7 everything will be 
// done by the react-router. 
// if we made links in our page by creating multiple html files, then when we click on the link the whole page will be reloaded because there
// a new html file is being loaded which is linked to the link we clicked. but when we use the react it won't be happened, the react will not 
// reload the page because there is only one html file will be presented if we use the react, here the page will be changed with the help of 
// the javascript functionality. here when we use the react, then we don't use the anchor tag (<a>) to make the links, instead we use the routing.
// here anchor tag will reload the page.

import React, {useState, useEffect, useMemo, useCallback} from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Contact from "./src/contact";
import About from "./src/about";
import Details from "./src/details";
import Dash from "./src/dash";
import Hello from "./src/hello";
import Hi from "./src/hi";
import Zero from "./src/zero";
import Github from "./src/github";

function App(){

    

    return(
        <>
        <BrowserRouter> {/* here routing start from the "BrowserRouter" and then it will go to the "routes" and then to the specified "route" */}
        <nav>
            <Link to="/">About</Link>  {/*here this links are used to make buttons in the page, which takes us to the specified route*/}

            <Link to="/contact">Contact</Link> {/*these links should be created inside the "BrowserRouter" only.*/}

            <Link to="/details">Details</Link> {/*here to remove this buttons when we click on the child page links (i.e hi, hello) then 
            write this <nav> tag inside the contact, About, details pages. */}

            <Link to="/dash">dash</Link>
            {/*here this link will be converted into anchor tag only at the end, but there is new functionality in this "link" code which make the changes
            in the anchor tag code and don't allow the page to reload. this "link" will write the more optimized code for anchor tag by modifing it.
            these are libraries only which are used  to write the code easily, but the browser will understand only html, css, javascript only.*/}
        </nav>
        <Routes>
            <Route path="/contact" element={<Contact></Contact>}></Route>

            <Route path="/" element={<About></About>}></Route> {/*here the path="/" means that this is the default shown page when we run the ssite. */}

            <Route path="/details" element={<Details></Details>}></Route>
            
            <Route path="/dash" element={<Dash></Dash>}>
            <Route index element={<Zero></Zero>}></Route> 
            <Route path="hi" element={<Hi></Hi>}></Route> {/*here this will be showed as the default page when we open the dash link with help of "index"*/}
            <Route path="hello" element={<Hello></Hello>}></Route>
            {/*here if we write the "path="/hello" " , i.e the / before the hello then it will be treated as new route and it will browse from starting
            but if we write the hello without / like-"path="hello" " then it will be attached to dash route and it won't be treated as new route
            there will be two paths, they are absolute path ("/details") which starts from starting (i.e from root level) and relative path ("details") which start 
            relative to the current path.*/}
            
            </Route>
            <Route path="/github/:name" element={<Github></Github>}></Route> {/*here to use the dynamic data which is fetched from the api to show
            in the web page then we have to use the "useParams()" function in the component where we want to show the data. to use this in path
            we have to use the ":" before the name or any other data we want to show.*/}
        </Routes>
        </BrowserRouter>
        </>
    )

}



ReactDOM.createRoot(document.getElementById('root')).render(<App/>);