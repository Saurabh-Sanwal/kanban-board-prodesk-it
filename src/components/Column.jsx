import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

const columnColors = {
  'To Do':       'bg-gray-100 border-gray-300',
  'In Progress': 'bg-blue-50 border-blue-300',
  'Done':        'bg-green-50 border-green-300',
}

const columnHeader = {
  'To Do':       'text-gray-700',
  'In Progress': 'text-blue-700',
  'Done':        'text-green-700',
}

const columnDot = {
  'To Do':       'bg-gray-400',
  'In Progress': 'bg-blue-500',
  'Done':        'bg-green-500',
}

export default function Column({ title, tasks, onDelete, onMove, onEdit, columns, searchQuery }) {
  const { setNodeRef, isOver } = useDroppable({ id: title })

  const filtered = tasks.filter((t) =>
    t.text.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div
      className={`flex-1  max-w-sm rounded-2xl border ${columnColors[title]} p-4 transition-all ${isOver ? 'ring-2 ring-indigo-400 ring-offset-2' : ''}`}
    >
      {/* Column header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${columnDot[title]}`}></span>
          <h2 className={`font-bold text-base ${columnHeader[title]}`}>{title}</h2>
        </div>
        <span className="text-xs font-semibold bg-white rounded-full px-2 py-0.5 shadow-sm text-gray-500">
          {filtered.length}
        </span>
      </div>

      {/* Cards */}
      <SortableContext items={filtered.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} className="min-h">
          {filtered.length === 0 ? (
            <div className="flex items-center justify-center h-24 text-gray-400 text-sm border-2 border-dashed border-gray-300 rounded-xl">
              {searchQuery ? 'No match' : 'Drop here'}
            </div>
          ) : (
            filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={onDelete}
                onMove={onMove}
                onEdit={onEdit}
                columns={columns}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  )
}