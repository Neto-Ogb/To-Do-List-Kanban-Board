import React, { useState } from "react";

export default function App() {
  const [columns, setColumns] = useState({
    todo: {
      name: "To Do",
      items: [
        { id: 1, content: "Wash Clothes" },
        { id: 2, content: "Practice Coding" },
      ],
    },

    inProgress: {
      name: "In Progress",
      items: [
        { id: 3, content: "Develop App" },
      ],
    },

    done: {
      name: "Done",
      items: [
        { id: 4, content: "Clean Kitchen" },
      ],
    },
  });

  const [newTask, setNewTask] = useState("");
  const [activeColumn, setActiveColumn] = useState("todo");
  const [draggedItem, setDraggedItem] = useState(null);

  // ADD TASK
  const AddTask = () => {
    if (newTask.trim() === "") return;

    setColumns((prevColumns) => ({
      ...prevColumns,
      [activeColumn]: {
        ...prevColumns[activeColumn],
        items: [
          ...prevColumns[activeColumn].items,
          {
            id: Date.now(),
            content: newTask,
          },
        ],
      },
    }));

    setNewTask("");
  };

  // REMOVE TASK
  const RemoveTask = (columnId, taskId) => {
    setColumns((prevColumns) => ({
      ...prevColumns,
      [columnId]: {
        ...prevColumns[columnId],
        items: prevColumns[columnId].items.filter(
          (item) => item.id !== taskId
        ),
      },
    }));
  };

  // DRAG START
  const HandleDragStart = (columnId, item) => {
    setDraggedItem({
      columnId,
      item,
    });
  };

  // ALLOW DROP
  const HandleDragOver = (e) => {
    e.preventDefault();
  };

  // DROP
  const HandleDrop = (e, targetColumnId) => {
    e.preventDefault();

    if (!draggedItem) return;

    const {
      columnId: sourceColumnId,
      item,
    } = draggedItem;

    // Don't do anything if dropped in same column
    if (sourceColumnId === targetColumnId) {
      setDraggedItem(null);
      return;
    }

    setColumns((prevColumns) => {
      const newColumns = { ...prevColumns };

      // Remove task from old column
      newColumns[sourceColumnId] = {
        ...newColumns[sourceColumnId],
        items: newColumns[sourceColumnId].items.filter(
          (i) => i.id !== item.id
        ),
      };

      // Add task to new column
      newColumns[targetColumnId] = {
        ...newColumns[targetColumnId],
        items: [
          ...newColumns[targetColumnId].items,
          item,
        ],
      };

      return newColumns;
    });

    setDraggedItem(null);
  };

  return (
    <div className="min-h-screen bg-[#0f1117] text-white px-6 py-10">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Task Board
          </h1>

          <p className="text-gray-400 mt-1">
            Organize and track your tasks
          </p>
        </div>

        {/* ADD TASK */}
        <div className="bg-[#181b23] border border-gray-800 rounded-xl p-4 mb-8">

          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Enter a new task..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  AddTask();
                }
              }}
              className="flex-1 bg-[#0f1117] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            />

            <select
              value={activeColumn}
              onChange={(e) =>
                setActiveColumn(e.target.value)
              }
              className="bg-[#0f1117] border border-gray-700 rounded-lg px-4 outline-none"
            >
              <option value="todo">
                To Do
              </option>

              <option value="inProgress">
                In Progress
              </option>

              <option value="done">
                Done
              </option>
            </select>

            <button
              onClick={AddTask}
              className="bg-blue-600 hover:bg-blue-700 px-6 rounded-lg font-medium transition"
            >
              Add Task
            </button>

          </div>

        </div>

        {/* BOARD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {Object.entries(columns).map(
            ([columnId, column]) => (

              <div
                key={columnId}
                onDragOver={HandleDragOver}
                onDrop={(e) =>
                  HandleDrop(e, columnId)
                }
                className="bg-[#181b23] border border-gray-800 rounded-xl p-4 min-h-[450px]"
              >

                {/* COLUMN HEADER */}
                <div className="flex items-center justify-between mb-5">

                  <h2 className="font-semibold text-lg">
                    {column.name}
                  </h2>

                  <span className="bg-gray-800 text-gray-400 text-sm px-3 py-1 rounded-full">
                    {column.items.length}
                  </span>

                </div>

                {/* TASKS */}
                <div className="space-y-3">

                  {column.items.map((item) => (

                    <div
                      key={item.id}
                      draggable={true}
                      onDragStart={() =>
                        HandleDragStart(
                          columnId,
                          item
                        )
                      }
                      className="bg-[#222631] border border-gray-700 rounded-lg p-4 cursor-grab active:cursor-grabbing hover:border-gray-500 transition"
                    >

                      <div className="flex items-start justify-between gap-3">

                        <p className="text-gray-200">
                          {item.content}
                        </p>

                        <button
                          onClick={() =>
                            RemoveTask(
                              columnId,
                              item.id
                            )
                          }
                          className="text-gray-500 hover:text-red-400 text-xl"
                        >
                          ×
                        </button>

                      </div>

                    </div>

                  ))}

                  {column.items.length === 0 && (

                    <div className="border border-dashed border-gray-700 rounded-lg p-8 text-center text-gray-500">
                      Drop tasks here
                    </div>

                  )}

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}