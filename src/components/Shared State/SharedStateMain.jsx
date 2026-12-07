import SharedState from "./SharedState"
import { useState } from "react";

export default function SharedStateMain() {

  // const [displayText, setDisplayText] = useState("");

  const [textData, setTextData] = useState({
    box1: "",
    box2: ""
  })

  const handleSetDisplayText = (box, text)=>{
    setTextData(prev=>({...prev, [box]: text}));
  }
  
  return (
    // <div>hello</div>
    <>
    <div>
      { Object.values(textData).map(([box])=>(
      // textData.map((box)=>{
        <SharedState
        input = {true}
        displayText = {box}
        setDisplayText = {handleSetDisplayText}
        />
      // }
    ))
      //   <SharedState
      //   input = {true}
      //   displayText = {displayText}
      //   setDisplayText = {setDisplayText}
      // />
      }
    </div>

    <div>
      {/* {<SharedState
        input = {false}
        displayText = {displayText}
      />} */}
    </div>
    </>
  )
}