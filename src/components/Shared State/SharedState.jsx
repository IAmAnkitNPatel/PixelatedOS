import { useState } from "react"
export default function SharedState({input=false}){
  const [displayText, setDisplayText] = useState(null);

  const handleInput = ()=>{

  
  // if(input){
    <input type="text" value={text} onChange={(e)=> 
    {
      setDisplayText(e.target.value);
    }
    }/>
    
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