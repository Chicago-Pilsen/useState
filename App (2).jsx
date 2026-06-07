import { useState } from "react";

function App() {
  // 1. A number — the classic counter
  const [count, setCount] = useState(0);

  // 2. A string — tracks whatever the user types
  const [name, setName] = useState("");

  // 3. A boolean — toggles a piece of UI on and off
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: "480px",
        margin: "40px auto",
        padding: "24px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        lineHeight: 1.6,
      }}
    >
      <h1>useState Demo</h1>

      {/* --- Number state --- */}
      <section style={{ marginBottom: "24px" }}>
        <h2>Counter</h2>
        <p>You clicked {count} times.</p>
        <button onClick={() => setCount(count + 1)}>Add 1</button>{" "}
        <button onClick={() => setCount(count - 1)}>Subtract 1</button>{" "}
        <button onClick={() => setCount(0)}>Reset</button>
      </section>

      {/* --- String state --- */}
      <section style={{ marginBottom: "24px" }}>
        <h2>Text input</h2>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
          style={{ padding: "6px", width: "60%" }}
        />
        <p>{name ? `Hello, ${name}!` : "Waiting for your name..."}</p>
      </section>

      {/* --- Boolean state --- */}
      <section>
        <h2>Toggle</h2>
        <button onClick={() => setShowMessage(!showMessage)}>
          {showMessage ? "Hide" : "Show"} message
        </button>
        {showMessage && <p>This message is controlled by a boolean state!</p>}
      </section>
    </div>
  );
}

export default App;
