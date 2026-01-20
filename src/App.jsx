import Counter from "./components/counter/counter";

function App (){
  return (
    <>
    <h1>Build a React component that displays a counter with the following constraints:</h1>
    <p>
    <b>  Requirements</b> <br />

The counter starts at 0. <br />

There is a button “Increment”. <br />

When the button is clicked 3 times rapidly, the counter should increase by only 1, not 3. <br />

If the user waits more than 1 second between clicks, the click count resets. <br /> <br />

<b>You must:</b> <br />

Use functional components <br />

Use React hooks only <br />

Avoid using any external libraries
    </p>

    <Counter/>
    </>
  )
}

export default App;