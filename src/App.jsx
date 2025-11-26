import { useState } from "react";
import Button from "./Button";
import Count from "./Count";

function App() {
  const [number, setNumber] = useState(0);
  return (
    <>
      <div>
        <h1
          style={{
            backgroundColor: "beige",
            color: "black",
            textAlign: "center",
            padding: "10px",
            fontFamily: "cursive",
            border: "1px solid grey",
            borderRadius: "15px",
          }}
        >
          <marquee behavior="" direction="">
            What's up babe, Click the button as much as you want the more you
            click the more you get it!, You naught little bitch !, Desperate for
            daddy's cock
          </marquee>
        </h1>
        <Button setNumber={setNumber} />
        {number < 3 ? <Count number={number} /> : null}
      </div>
    </>
  );
}

export default App;
