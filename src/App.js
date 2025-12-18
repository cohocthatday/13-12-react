import { useState } from "react";
import Display from "./Display";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bài tập đếm số</h1>

      <Display count={count} />

      <button onClick={() => setCount(count + 1)}>
        + Tăng
      </button>

      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        - Giảm
      </button>
    </div>
  );
}

export default App;
