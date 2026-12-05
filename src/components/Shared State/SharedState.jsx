import { useState } from "react"
export default function SharedState({input=false}){
  // const [displayText, setDisplayText] = useState("");

  const handleInput = ()=>{

  
  // if(input){
    return( <input type="text" value={displayText} onChange={(e)=> 
    {
      setDisplayText(e.target.value);
    }
    }/>
    )
    
  // }
  }
  return(
    <>
    <div>
      {input ? handleInput() : null}

    </div>
    <div>{displayText}</div>
  
  </>
  )
}