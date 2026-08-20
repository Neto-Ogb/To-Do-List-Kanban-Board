import React, { useState } from "react"

export default function App(){

  const [columns, setColumns] = useState({
    todo:{
      name: "To Do",
      items: [
        {id: 1, content: "Wash Clothes"},
        {id: 1, content: "Practice Coding"}
      ]
    },
    inProgress:{
      name: "In Progress",
      items: [
        {id: 1, content: "Develop App"},
      ]
    },
    done:{
      name: "Done",
      items: [
        {id: 1, content: "Clean Kitchen"}
      ]
    }
  })

  const [newTask, setNewTask] = useState("")
  const [activeColumn, setActiveColumn] = useState("todo")
  const [draggedItem, setDraggedItem] = useState(null)

  const AddTask = () => {
    if(newTask.trim() == "") return

    const updatedColumns = {...columns}

    updatedColumns[activeColumn].items.push({
      id: Date.now().toString(),
      content: newTask
    })

    setColumns(updatedColumns)
    setNewTask("")
  }

  const RemoveTask = (columnId, taskId) => {
    const updatedColumns = {...columns}

    updatedColumns[columnId].items = updatedColumns[columnId].items.filter((item) => item.id != taskId)

    setColumns(updatedColumns)
  }

  const HandleDragStart = (columnId, item) => {
    setDraggedItem(columnId, item)
  }

  const HandleDragOver = (e) => {
    e.preventDefault()
  }

  const HandleDrop = (e, columnId) => {
    e.preventDefault()

    if(!draggedItem) return

    const {columnId: sourceColumnId, item} = draggedItem

    if(sourceColumnId == columnId) return

    const updatedColumns = {...columns}

    updatedColumns[sourceColumnId].items = updatedColumns[sourceColumnId].items.filter((i) => i.id != item.id)

    updatedColumns[columnId].item.push(item)

    setColumns(updatedColumns)
    setDraggedItem(null)
  }

  return(
    <div className="min-h-screen bg-black/90 justify-center">
    </div>
  );
}