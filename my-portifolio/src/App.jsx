import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <h1>
      <a
        href="#"
        className="align-middle text-4xl font-bold text-blue-600 hover:text-blue-800 transition-colors duration-100"
      >
        ROOT
      </a>
    </h1>
  );
}

export default App;
