import React, { useState, useEffect } from "react";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  // Fetch messages from backend
  const fetchMessages = async () => {
    const res = await fetch("http://localhost:5000/api/data");
    const data = await res.json();
    setMessages(data);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Submit new message
  const handleSubmit = async () => {
    await fetch("http://localhost:5000/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input }),
    });

    setInput("");
    fetchMessages(); // refresh
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React + Node + SQLite Demo</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter text..."
      />
      <button onClick={handleSubmit}>Save</button>

      <h2>Stored Messages:</h2>
      <ul>
        {messages.map((msg) => (
          <li key={msg.id}>{msg.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;