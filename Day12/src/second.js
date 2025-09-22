import Third from "./third";

export default function Second(props){
    return(
        <>
        <h2>kaise ho aap</h2>
        <Third countss={props.counts} setcountss={props.setcounts} ></Third>
        </>
    )
}