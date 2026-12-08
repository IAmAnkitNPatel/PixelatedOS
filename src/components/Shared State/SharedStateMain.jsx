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
      {
      <SharedState
        // key = {box}
        id = {"box1"}
        input = {true}
        displayText = {textData.box1}
        setDisplayText = {handleSetDisplayText}
        />
    //   { Object.keys(textData).map((box)=>(
      
      
    //     <SharedState
    //     key = {box}
    //     id = {box}
    //     input = {true}
    //     displayText = {textData[box]}
    //     setDisplayText = {handleSetDisplayText}
    //     />
      
    // )) }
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