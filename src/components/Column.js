import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

export default function Column({ id, title, tasks, search }) {
  return (
    <Droppable droppableId={id}>
      {(provided) => (
        <div
          className="column"
          ref={provided.innerRef}
          {...provided.droppableProps}
        >
          <h2>{title}</h2>

          {tasks
            .filter(t =>
              t.text.toLowerCase().includes(search.toLowerCase())
            )
            .map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}