export type Category = 'Work' | 'Study' | 'Personal' | 'Health'
export type Priority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  category: Category
  priority: Priority
  done: boolean
  createdAt: number
}

export const CATEGORIES: Category[] = ['Work', 'Study', 'Personal', 'Health']
export const PRIORITIES: Priority[] = ['low', 'medium', 'high']

export const CATEGORY_STYLES: Record<Category, string> = {
  Work: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  Study: 'bg-violet-500/15 text-violet-300 ring-violet-500/30',
  Personal: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  Health: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
}

export const PRIORITY_DOT: Record<Priority, string> = {
  high: 'bg-rose-400',
  medium: 'bg-amber-400',
  low: 'bg-slate-500',
}

export const makeId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}${Math.random().toString(36).slice(2)}`
