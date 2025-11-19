import { useState } from "react"

function HelloWorld(){
    const [name,setName]= useState("Raghunadha Reddy");
    return<div>
        <input type="text" onChange={(e)=>setName(e.target.value)}/><br></br>
        <h1>Hello World mr. {name}</h1>
    </div>
}
export default HelloWorld