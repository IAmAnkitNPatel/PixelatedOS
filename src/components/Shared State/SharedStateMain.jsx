import SharedState from "./SharedState"

export default function SharedStateMain() {

  const [displayText, setDisplayText] = useState("");
  
  return (
    // <div>hello</div>
    <>
    <div>
      {<SharedState
        input = {true}
      />}
    </div>

    <div>
      {<SharedState/>}
    </div>
    </>
  )
}