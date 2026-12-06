import { useState } from "react"
export default function SharedState(props){
  // const [displayText, setDisplayText] = useState("");

  const handleInput = ()=>{

  
  // if(input){
    return( <input type="text" value={props.displayText} onChange={(e)=> 
    {
      props.setDisplayText(e.target.value);
    }
    }/>
    )
    
  // }
  }
  return(
    <>
    <div>
      {props.input ? handleInput() : null}

    </div>
    <div>{props.displayText}</div>
  
  </>
  )
}