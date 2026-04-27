import React from "react";
import Column from "./Column";
import { DragDropContext } from "@hello-pangea/dnd";

export default function Board({ data, setData, search }) {

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const source = result.source.droppableId;
    const dest = result.destination.droppableId;

    const sourceItems = Array.from(data[source]);
    const [moved] = sourceItems.splice(result.source.index, 1);

    const destItems = Array.from(data[dest]);
    destItems.splice(result.destination.index, 0, moved);

    setData({
      ...data,
      [source]: sourceItems,
      [dest]: destItems
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="board">
        <Column id="todo" title="TO DO" tasks={data.todo} search={search} />
        <Column id="progress" title="IN PROGRESS" tasks={data.progress} search={search} />
        <Column id="done" title="DONE" tasks={data.done} search={search} />
      </div>
    </DragDropContext>
  );
}