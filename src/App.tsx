import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { CATEGORIES, makeId } from './types'
import type { Category, Priority, Task } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import FocusMode from './components/FocusMode'
import ProgressCard from './components/ProgressCard'

type Status = 'all' | 'active' | 'done'

const RANK: Record<Priority, number> = { high: 0, medium: 1, low: 2 }
const STATUSES: Status[] = ['all', 'active', 'done']

const seed: Task[] = [
  { id: 'seed1', title: 'Plan the week ahead', category: 'Personal', priority: 'medium', done: false, createdAt: 3 },
  { id: 'seed2', title: 'Revise notes for tomorrow', category: 'Study', priority: 'high', done: false, createdAt: 2 },
  { id: 'seed3', title: 'Go for a 20 minute walk', category: 'Health', priority: 'low', done: true, createdAt: 1 },
]

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow.tasks', seed)
  const [category, setCategory] = useState<Category | 'All'>('All')
  const [status, setStatus] = useState<Status>('all')
  const [query, setQuery] = useState('')
  const [leaving, setLeaving] = useState<string[]>([])
  const [focusId, setFocusId] = useState<string | null>(null)

  const add = (title: string, cat: Category, priority: Priority) =>
    setTasks((t) => [{ id: makeId(), title, category: cat, priority, done: false, createdAt: Date.now() }, ...t])

  const toggle = (id: string) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))

  const edit = (id: string, title: string) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, title } : x)))

  const remove = (id: string) => {
    setLeaving((l) => [...l, id])
    setTimeout(() => {
      setTasks((t) => t.filter((x) => x.id !== id))
      setLeaving((l) => l.filter((x) => x !== id))
    }, 300)
  }

  const clearDone = () => setTasks((t) => t.filter((x) => !x.done))

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tasks
      .filter((t) => category === 'All' || t.category === category)
      .filter((t) => status === 'all' || (status === 'done' ? t.done : !t.done))
      .filter((t) => !q || t.title.toLowerCase().includes(q))
      .sort((a, b) => Number(a.done) - Number(b.done) || RANK[a.priority] - RANK[b.priority] || b.createdAt - a.createdAt)
  }, [tasks, category, status, query])

  const doneCount = tasks.filter((t) => t.done).length
  const focusTask = tasks.find((t) => t.id === focusId) ?? null
  const countFor = (c: Category | 'All') =>
    tasks.filter((t) => c === 'All' || t.category === c).length

  const chip = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm transition ${
      active ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'
    }`

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <header className="mb-8">
        <p className="text-sm text-slate-400">
          {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          {greeting()}, <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">let’s plan.</span>
        </h1>
      </header>

      <div className="space-y-6">
        <ProgressCard done={doneCount} total={tasks.length} />
        <TaskForm onAdd={add} />

        <div className="flex flex-wrap items-center gap-2">
          {(['All', ...CATEGORIES] as const).map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={chip(category === c)}>
              {c} <span className="ml-1 opacity-60">{countFor(c)}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tasks"
              aria-label="Search tasks"
              className="w-full rounded-xl border border-white/10 bg-slate-900/70 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-400"
            />
          </div>
          <div className="flex gap-1 rounded-full bg-white/5 p-1">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`rounded-full px-4 py-1 text-sm capitalize transition ${
                  status === s ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-400">
            {tasks.length === 0 ? 'No tasks yet. Add one above.' : 'No tasks match your filters.'}
          </div>
        ) : (
          <ul className="space-y-3">
            {visible.map((t) => (
              <TaskItem
                key={t.id}
                task={t}
                leaving={leaving.includes(t.id)}
                onToggle={toggle}
                onRemove={remove}
                onEdit={edit}
                onFocus={setFocusId}
              />
            ))}
          </ul>
        )}

        {doneCount > 0 && (
          <div className="text-right">
            <button onClick={clearDone} className="text-sm text-slate-400 underline-offset-4 transition hover:text-rose-300 hover:underline">
              Clear completed ({doneCount})
            </button>
          </div>
        )}
      </div>

      {focusTask && (
        <FocusMode task={focusTask} onClose={() => setFocusId(null)} onComplete={() => toggle(focusTask.id)} />
      )}
    </div>
  )
}
