import { createContext } from "react";

const Globalcontext = createContext("rohit"); // here this " createContext("rohit") " will be stored as the object like "{object = {current: value}}"
// so we can access this value using the usecontext hook. here this "createContext()" will take anything as input like array, string, number, etc....
//and it will return the oject with the value we passed and the key as "current".
export default Globalcontext;