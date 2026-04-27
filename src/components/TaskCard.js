import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { motion } from "framer-motion";

export default function TaskCard({ task, index }) {

  const isOverdue = new Date(task.deadline) < new Date();

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <motion.div
          layout
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
          className={`task ${task.priority} ${isOverdue ? "overdue" : ""}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <h4>{task.text}</h4>
          <p>{task.deadline}</p>
        </motion.div>
      )}
    </Draggable>
  );
}