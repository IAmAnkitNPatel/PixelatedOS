import { useState } from "react"
export default function SharedState(props){
  // const [displayText, setDisplayText] = useState("");

  const handleInput = ()=>{

  
  // if(input){
    return( <input type="text" value={props.displayText} onChange={(e)=> 
    {
      // props.setDisplayText(e.target.value);
      props.setDisplayText(props.displayText, e.target.value);
    }
    }/>
    )
    
  // }
  }
  return(
    <>
    <div>
      <span>
      {props.input ? handleInput() : null}
      </span>
    <span>
    {props.displayText}
    </span>
    </div>
  
  </>
  )
}