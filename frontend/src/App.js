import React, { useState, useEffect } from "react";

function App() {
  const [input, setInput] = useState("");
  const [stored, setStored] = useState("");

  // Fetch stored data on load
  useEffect(() => {
    fetch("http://localhost:5000/api/data")
      .then((res) => res.json())
      .then((data) => setStored(data.data));
  }, []);

  // Submit new data
  const handleSubmit = async () => {
    await fetch("http://localhost:5000/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input }),
    });

    // Refresh stored data
    const res = await fetch("http://localhost:5000/api/data");
    const data = await res.json();
    setStored(data.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React + Node Demo</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter text..."
      />
      <button onClick={handleSubmit}>Save</button>
      <h2>Stored Data:</h2>
      <p>{stored}</p>
    </div>
  );
}

export default App;