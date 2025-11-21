import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 data-testid="count-value">Count: {count}</h1>

      <button data-testid="increment-btn" onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button data-testid="decrement-btn" onClick={() => setCount(count - 1)}>
        Decrement
      </button>

      <button data-testid="reset-btn" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default App;

