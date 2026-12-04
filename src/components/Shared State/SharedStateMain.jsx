import SharedState from "./SharedState"

export default function SharedStateMain() {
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