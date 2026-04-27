import React, { useState, useEffect } from "react";
import Board from "./src/components/Board";
import TaskInput from "./src/components/TaskInput";
import "./App.css";

const initialData = {
  todo: [],
  progress: [],
  done: []
};

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(data));
  }, [data]);

  return (
    <div className="app">
      <h1>⚡ Task Pro</h1>

      <input
        className="search"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <TaskInput setData={setData} />
      <Board data={data} setData={setData} search={search} />
    </div>
  );
}