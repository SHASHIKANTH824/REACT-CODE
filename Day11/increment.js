

export default function Increment({counts, setcounts}){
    
        return(
            <>
            <h2>Counter is: {counts}</h2>
            <button onClick={()=>setcounts(counts+1)}>Increment</button>
            </>
        )
    }
    