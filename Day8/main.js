// the concept of closure:

function greet(){
    let a = 20;

    function meet(){
        console.log(a);
    }

    return meet;
}

const num = greet();
num(); // here the output is 20. here the memory allocated for greet() function will be removed automatically from the stack after it returns the meet, but
// here the num is accessing the values of greet function even after memory for greet function is removed because the memory allocated for the greet is in heap, 
// so it will be stored in the even after function is executed. so the num can access the values of greet function, here the reference of greet is stored . 
// here this meet() ( i.e inside greet() function ) is known as the closure and this closure will store the reference of all values it uses. so here the meet() will 
// store the reference of "a" . In other words, the closure gives a function access to its outer scope. In other langauges it may won't work but incase of javascript 
// it will work.


// concept of useCallback hook: it is a react hook that lets you to cache (store) a function defenition between re-renders. here this will bring the previously
// created function which is stored, it won't allow you to create a new function if there are no changes in the function. 
// syntax: useCallback(callbackfunction,dependencies array).
