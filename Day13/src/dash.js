
import { Outlet, Link } from "react-router";

export default function Dash(){
    return(
        <>
        <nav> {/*here in main page only we have to write this <nav> inside the <BrowserRouter>, but in the child pages we can write it outside also */}
            <Link to="/dash">Dash</Link> 
            <Link to="hi">Hi</Link>    {/*used to create the buttons*/}
            <Link to="hello">Hello</Link>
        </nav>
        <Outlet></Outlet> {/*here this will render the content of the route that is currently active, i.e the content present in the link we clicked
                             will be displayed in this page with the help of <Outlet></Outlet>. if this <Outlet></Outlet> is written in first line then 
                             the the content present in the link we clicked will be displayed first before the content present in this dash page.*/}
        </>
    )
}