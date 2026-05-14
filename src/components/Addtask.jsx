import { useState } from 'react'

export default function AddTask({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('Medium')

  const handleSubmit = () => {
    if (!text.trim()) return
    onAdd(text.trim(), priority)
    setText('')
    setPriority('Medium')
  }

  return (
    <div className="flex flex-col sm:flex-row gap-2 w-full max-w-2xl mx-auto">
      <input
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <button
        onClick={handleSubmit}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-sm"
      >
        + Add


      </button>

      {/* hello */}
    </div>
  )
}