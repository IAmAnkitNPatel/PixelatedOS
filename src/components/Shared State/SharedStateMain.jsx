import SharedState from "./SharedState"
import { useState } from "react";

export default function SharedStateMain() {

  // const [displayText, setDisplayText] = useState("");

  const [textData, setTextData] = useState({
    box1: "",
    box2: ""
  })
  
  return (
    // <div>hello</div>
    <>
    <div>
      { 
      // textData.
        <SharedState
        input = {true}
        displayText = {displayText}
        setDisplayText = {setDisplayText}
      />
      }
    </div>

    <div>
      {<SharedState
        input = {false}
        displayText = {displayText}
      />}
    </div>
    </>
  )
}