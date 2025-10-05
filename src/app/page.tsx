"use client";

import Draggable from "@/components/Draggable";
import { useSocket } from "@/hooks/useSocket";
import { selectColumn, setKanbanState } from "@/lib/features/kanbanSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import Droppable from "@/components/Droppable";
import { useState } from "react";
import { KanbanState } from "@/types/interfaces";

export default function Kanban() {
  const columns = useAppSelector(selectColumn);
  const dispatch = useAppDispatch();
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskText, setTaskText] = useState("");
  const [editingColumnId, setEditingColumnId] = useState<string | null>(null);
  const [columnText, setColumnText] = useState("");

  const socket = useSocket({
    listenerName: "kanbanState",
    setter: (state: KanbanState) => dispatch(setKanbanState(state)),
  });

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const toColumnId = over.id;
    socket.emit("moveTask", { taskId, toColumnId });
  }

  function handleEditTask(taskId: string, currentTitle: string) {
    setEditingTaskId(taskId);
    setTaskText(currentTitle);
  }

  function handleSaveTask(taskId: string) {
    socket.emit("editTask", { taskId, title: taskText });
    setEditingTaskId(null);
    setTaskText("");
  }

  function handleEditColumn(columnId: string, currentTitle: string) {
    setEditingColumnId(columnId);
    setColumnText(currentTitle);
  }

  function handleSaveColumn(columnId: string) {
    socket.emit("editColumn", { columnId, title: columnText });
    setEditingColumnId(null);
    setColumnText("");
  }

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    })
  );

  return (
    <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
      <ul className="flex gap-6 items-start my-5 overflow-x-auto px-4">
        {columns.map((column) => (
          <li
            key={column.id}
            className=" w-[350px]  flex-shrink-0 bg-black p-2 rounded cursor-pointer"
          >
            <div className="flex justify-between items-center mb-2">
              {editingColumnId === column.id ? (
                <>
                  <input
                    value={columnText}
                    onChange={(e) => setColumnText(e.target.value)}
                    className="p-1 text-white rounded"
                  />
                  <button
                    onClick={() => handleSaveColumn(column.id)}
                    className="text-green-500"
                  >
                    ✔
                  </button>
                </>
              ) : (
                <>
                  <h2 className="font-bold text-lg text-white">
                    {column.title}
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditColumn(column.id, column.title)}
                      className="text-yellow-400"
                    >
                      ✏
                    </button>
                    <button
                      onClick={() =>
                        socket.emit("removeColumn", { columnId: column.id })
                      }
                      className="text-red-500"
                    >
                      ✖
                    </button>
                  </div>
                </>
              )}
            </div>

            <Droppable id={column.id}>
              <div className="flex flex-col gap-2">
                {column.tasks.map((task) => (
                  <Draggable id={task.id} key={task.id}>
                    <div className="flex justify-between items-center bg-gray-800 p-2 rounded cursor-grab">
                      {editingTaskId === task.id ? (
                        <>
                          <input
                            value={taskText}
                            onChange={(e) => setTaskText(e.target.value)}
                            className="p-1 text-white rounded"
                          />
                          <button
                            onClick={() => handleSaveTask(task.id)}
                            className="text-green-500"
                          >
                            ✔
                          </button>
                        </>
                      ) : (
                        <>
                          <h2 className="text-lg font-bold text-white">
                            {task.title}
                          </h2>
                          <div className="flex gap-2">
                            <button
                              className="text-yellow-400"
                              onClick={() =>
                                handleEditTask(task.id, task.title)
                              }
                            >
                              ✏
                            </button>
                            <button
                              className="text-red-500"
                              onClick={() =>
                                socket.emit("removeTask", { taskId: task.id })
                              }
                            >
                              ✖
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </Draggable>
                ))}
              </div>
            </Droppable>

            <button
              onClick={() =>
                socket.emit("addTask", {
                  columnId: column.id,
                  title: "New Task",
                })
              }
              className="mt-2 text-blue-400"
            >
              + Add task
            </button>
          </li>
        ))}
        <li className="bg-black p-2 rounded cursor-pointer">
          <button
            onClick={() =>
              socket.emit("addColumn", {
                title: "Column",
              })
            }
            className="text-blue-400"
          >
            + Add Column
          </button>
        </li>
      </ul>
    </DndContext>
  );
}
