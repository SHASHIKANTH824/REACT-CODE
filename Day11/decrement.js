

export default function Decrement(props){ // here we can also take the parameters as props like- "Decrement(props)" in place of Increment({counts, setcounts}), 
// but when we use this we have to use the "props." (ex: props.setcounts(props.counts-1) ) to access the props because it will be stored as the object.
    
        return(
            <>
            <button onClick={()=>props.setcounts(props.counts-1)}>Decrement</button>
            </>
        )
    }
