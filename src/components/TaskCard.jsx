import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const priorityStyles = {
  High:   'border-l-4 border-red-500',
  Medium: 'border-l-4 border-yellow-400',
  Low:    'border-l-4 border-green-500',
}

const priorityBadge = {
  High:   'bg-red-100 text-red-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low:    'bg-green-100 text-green-700',
}

export default function TaskCard({ task, onDelete, onMove, onEdit, columns }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const handleEditSave = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim())
    }
    setIsEditing(false)
  }

  const otherColumns = columns.filter((c) => c !== task.column)

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-xl shadow-sm p-3 mb-3 ${priorityStyles[task.priority]} cursor-grab active:cursor-grabbing`}
      {...attributes}
      {...listeners}
    >
      {/* Priority badge */}
      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${priorityBadge[task.priority]}`}>
        {task.priority}
      </span>

      {/* Task text / inline edit */}
      {isEditing ? (
        <input
          autoFocus
          className="mt-2 w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEditSave}
          onKeyDown={(e) => e.key === 'Enter' && handleEditSave()}
          onPointerDown={(e) => e.stopPropagation()} // prevent drag while editing
        />
      ) : (
        <p
          className="mt-2 text-sm text-gray-800 break cursor-text"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setIsEditing(true)}
          title="Click to edit"
        >
          {task.text}
        </p>
      )}

      {/* Move buttons */}
      <div
        className="mt-3 flex flex-wrap gap-1"
        onPointerDown={(e) => e.stopPropagation()}
      >
        {otherColumns.map((col) => (
          <button
            key={col}
            onClick={() => onMove(task.id, col)}
            className="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-2 py-1 rounded-lg transition"
          >
            → {col}
          </button>
        ))}
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-2 py-1 rounded-lg transition ml-auto"
        >
          Delete
        </button>
      </div>
    </div>
  )
}