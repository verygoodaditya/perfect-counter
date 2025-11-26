import React from "react";

export default function Button({ setNumber }) {
  return (
    <div>
      <button
        onClick={() => {
          setNumber((prevNumber) => prevNumber + 1);
        }}
      >
        Click here 😏
      </button>
    </div>
  );
}
