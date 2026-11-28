import { useState } from 'react'
import type { FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { CATEGORIES, PRIORITIES } from '../types'
import type { Category, Priority } from '../types'

interface Props {
  onAdd: (title: string, category: Category, priority: Priority) => void
}

const field =
  'rounded-xl border border-white/10 bg-slate-900/70 px-3 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20'

export default function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<Category>('Work')
  const [priority, setPriority] = useState<Priority>('medium')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    onAdd(clean, category, priority)
    setTitle('')
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What do you need to do?"
        aria-label="Task title"
        maxLength={120}
        className={`${field} flex-1`}
      />
      <div className="flex gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          aria-label="Category"
          className={`${field} flex-1 sm:flex-none`}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          aria-label="Priority"
          className={`${field} flex-1 capitalize sm:flex-none`}
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <button
          type="submit"
          className="flex items-center gap-2 rounded-xl bg-indigo-500 px-5 text-sm font-semibold text-white transition hover:bg-indigo-400 active:scale-95"
        >
          <Plus size={18} /> Add
        </button>
      </div>
    </form>
  )
}
