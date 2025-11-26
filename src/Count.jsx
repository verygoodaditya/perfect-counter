import React, { useEffect } from "react";

export default function Count({ number }) {
  useEffect(() => {
    document.title = `you clicked ${number} times`;

    return () => {
      document.title = "Standard Website title";
    };
  }, [number]);
  return (
    <div>
      <h1>{number}</h1>
    </div>
  );
}
