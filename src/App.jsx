import { useState, useEffect } from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import Column from './components/Column'
import AddTask from './components/AddTask'

const COLUMNS = ['To Do', 'In Progress', 'Done']

const DEFAULT_TASKS = [
  { id: '1', text: 'Read the Sprint 05 brief carefully', priority: 'High',   column: 'To Do' },
  { id: '2', text: 'Set up Vite + React project',         priority: 'High',   column: 'In Progress' },
  { id: '3', text: 'Configure Tailwind CSS',              priority: 'Medium', column: 'In Progress' },
  { id: '4', text: 'Deploy to Vercel',                    priority: 'Medium', column: 'To Do' },
  { id: '5', text: 'Record QA demo video',                priority: 'Low',    column: 'Done' },
]

function loadFromStorage() {
  try {
    const saved = localStorage.getItem('kanban_tasks')
    return saved ? JSON.parse(saved) : DEFAULT_TASKS
  } catch {
    return DEFAULT_TASKS
  }
}

export default function App() {
  const [tasks, setTasks]           = useState(loadFromStorage)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeId, setActiveId]     = useState(null)

  // Persist to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks))
  }, [tasks])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  // ── CRUD ─────────────────────────────────────────────
  const addTask = (text, priority) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      priority,
      column: 'To Do',
    }
    setTasks((prev) => [...prev, newTask])
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const moveTask = (id, toColumn) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, column: toColumn } : t))
    )
  }

  const editTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    )
  }

  // ── Drag and Drop ─────────────────────────────────────
  const handleDragStart = ({ active }) => {
    setActiveId(active.id)
  }

  const handleDragOver = ({ active, over }) => {
    if (!over) return
    const activeTask = tasks.find((t) => t.id === active.id)
    if (!activeTask) return

    // Dropped over a column droppable
    if (COLUMNS.includes(over.id)) {
      if (activeTask.column !== over.id) {
        setTasks((prev) =>
          prev.map((t) => (t.id === active.id ? { ...t, column: over.id } : t))
        )
      }
      return
    }

    // Dropped over another card
    const overTask = tasks.find((t) => t.id === over.id)
    if (!overTask) return

    if (activeTask.column !== overTask.column) {
      setTasks((prev) =>
        prev.map((t) => (t.id === active.id ? { ...t, column: overTask.column } : t))
      )
    } else {
      // Reorder within same column
      setTasks((prev) => {
        const colTasks = prev.filter((t) => t.column === activeTask.column)
        const otherTasks = prev.filter((t) => t.column !== activeTask.column)
        const oldIndex = colTasks.findIndex((t) => t.id === active.id)
        const newIndex = colTasks.findIndex((t) => t.id === over.id)
        const reordered = arrayMove(colTasks, oldIndex, newIndex)
        return [...otherTasks, ...reordered]
      })
    }
  }

  const handleDragEnd = () => {
    setActiveId(null)
  }

  const activeTask = tasks.find((t) => t.id === activeId)

  const totalDone = tasks.filter((t) => t.column === 'Done').length

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Kanban Board</h1>
            <p className="text-xs text-gray-500">Sprint 05 — Prodesk IT</p>
          </div>
          {/* Search */}
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-2 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Progress bar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Overall Progress</span>
            <span>{totalDone} / {tasks.length} tasks done</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
              style={{ width: tasks.length ? `${(totalDone / tasks.length) * 100}%` : '0%' }}
            />
          </div>
        </div>

        {/* Add Task */}
        <AddTask onAdd={addTask} />

        {/* Kanban Columns */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex flex-col md:flex-row gap-4">
            {COLUMNS.map((col) => (
              <Column
                key={col}
                title={col}
                tasks={tasks.filter((t) => t.column === col)}
                onDelete={deleteTask}
                onMove={moveTask}
                onEdit={editTask}
                columns={COLUMNS}
                searchQuery={searchQuery}
              />
            ))}
          </div>

          {/* Drag overlay — ghost card while dragging */}
          <DragOverlay>
            {activeTask && (
              <div className="bg-white rounded-xl shadow-lg p-3 border-l-4 border-indigo-400 opacity-90 text-sm text-gray-700 max-w-xs">
                {activeTask.text}
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>
    </div>
  )
}