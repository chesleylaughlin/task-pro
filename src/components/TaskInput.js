import React, { useState } from "react";

export default function TaskInput({ setData }) {
  const [text, setText] = useState("");

  const addTask = () => {
    if (!text) return;

    const newTask = {
      id: Date.now().toString(),
      text,
      priority: "medium",
      deadline: "2026-05-01"
    };

    setData(prev => ({
      ...prev,
      todo: [...prev.todo, newTask]
    }));

    setText("");
  };

  return (
    <div className="input-row">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="New task..."
      />
      <button onClick={addTask}>ADD</button>
    </div>
  );
}