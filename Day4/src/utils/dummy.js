const arr = [{name:"T-shirt", offer:"45-65% off", price:200}, {name:"shirt", offer:"25-65% off",price:300}, {name:"lenin-shirt", offer:"15-65% off",price:500}, {name:"jeans-shirt", offer:"50-65% off",price:100}, {name:"T-shirt", offer:"45-65% off",price:2000}, {name:"T-shirt", offer:"19-65% off",price:2200}, {name:"Thick-shirt", offer:"40-60% off",price:2008}, {name:"Thin-shirt", offer:"45-75% off",price:1200}, {name:"shirt", offer:"45-95% off",price:200},]

export default arr;

// here we can't write the export default before const arr or let or var . and in each file there will be only one export default line . 
// multiple export default lines are not allowed. here we can write the only export before the function like "export function greet(){}"
// and while importing we have to put the function name or anything (like arr etc) inside the curly braces like "import {greet, meet} from
// "./utils/dummy" ". here we can import multiple functions at a time also. 