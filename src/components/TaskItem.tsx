import { useState } from 'react'
import { Check, Pencil, Target, Trash2 } from 'lucide-react'
import { CATEGORY_STYLES, PRIORITY_DOT } from '../types'
import type { Task } from '../types'

interface Props {
  task: Task
  leaving: boolean
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onEdit: (id: string, title: string) => void
  onFocus: (id: string) => void
}

export default function TaskItem({ task, leaving, onToggle, onRemove, onEdit, onFocus }: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  const startEdit = () => {
    setDraft(task.title)
    setEditing(true)
  }
  const save = () => {
    const clean = draft.trim()
    if (clean && clean !== task.title) onEdit(task.id, clean)
    setEditing(false)
  }

  const iconBtn =
    'rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white'

  return (
    <li
      className={`task-enter group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 pr-2 backdrop-blur transition-all duration-300 hover:border-indigo-400/40 ${
        leaving ? 'translate-x-6 scale-95 opacity-0' : ''
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
        className={`grid h-7 w-7 flex-none place-items-center rounded-full border-2 transition-all duration-300 ${
          task.done
            ? 'border-emerald-400 bg-emerald-400 text-slate-900 scale-110'
            : 'border-slate-600 hover:border-indigo-400'
        }`}
      >
        {task.done && <Check size={16} strokeWidth={3} />}
      </button>

      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save()
              if (e.key === 'Escape') setEditing(false)
            }}
            aria-label="Edit task title"
            className="w-full rounded-lg border border-indigo-400 bg-slate-900 px-2 py-1 text-sm outline-none"
          />
        ) : (
          <p
            onDoubleClick={startEdit}
            className={`truncate text-[15px] transition-colors duration-300 ${
              task.done ? 'text-slate-500 line-through' : 'text-slate-100'
            }`}
          >
            {task.title}
          </p>
        )}
        <div className="mt-1 flex items-center gap-2 text-xs">
          <span className={`rounded-full px-2 py-0.5 ring-1 ${CATEGORY_STYLES[task.category]}`}>
            {task.category}
          </span>
          <span className="flex items-center gap-1 capitalize text-slate-400">
            <span className={`h-2 w-2 rounded-full ${PRIORITY_DOT[task.priority]}`} />
            {task.priority}
          </span>
        </div>
      </div>

      <div className="flex items-center opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        {!task.done && (
          <button onClick={() => onFocus(task.id)} aria-label="Start focus mode" title="Focus on this task" className={iconBtn}>
            <Target size={18} />
          </button>
        )}
        <button onClick={startEdit} aria-label="Edit task" title="Edit" className={iconBtn}>
          <Pencil size={18} />
        </button>
        <button onClick={() => onRemove(task.id)} aria-label="Delete task" title="Delete" className={`${iconBtn} hover:text-rose-400`}>
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  )
}
