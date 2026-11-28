import { useEffect, useState } from 'react'
import { Check, Pause, Play, RotateCcw, X } from 'lucide-react'
import type { Task } from '../types'

interface Props {
  task: Task
  onClose: () => void
  onComplete: () => void
}

const BREAK_SECONDS = 5 * 60
const PRESETS = [15, 25, 50]
const RADIUS = 118
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const format = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export default function FocusMode({ task, onClose, onComplete }: Props) {
  const [minutes, setMinutes] = useState(25)
  const [onBreak, setOnBreak] = useState(false)
  const [left, setLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)

  const total = onBreak ? BREAK_SECONDS : minutes * 60

  // tick every second while the timer is running
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [running])

  // when time runs out, switch between focus and break
  useEffect(() => {
    if (left > 0) return
    setRunning(false)
    if (!onBreak) setSessions((n) => n + 1)
    setOnBreak(!onBreak)
    setLeft(onBreak ? minutes * 60 : BREAK_SECONDS)
  }, [left, onBreak, minutes])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    document.title = running ? `${format(left)} | TaskFlow` : 'TaskFlow'
    return () => {
      document.title = 'TaskFlow'
    }
  }, [left, running])

  const pickPreset = (m: number) => {
    if (running || onBreak) return
    setMinutes(m)
    setLeft(m * 60)
  }
  const reset = () => {
    setRunning(false)
    setLeft(total)
  }

  const accent = onBreak ? 'text-emerald-300' : 'text-indigo-300'
  const stroke = onBreak ? '#34d399' : '#818cf8'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Focus mode"
      className="fade-in fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 p-6 backdrop-blur-md"
    >
      <button
        onClick={onClose}
        aria-label="Exit focus mode"
        className="absolute right-5 top-5 rounded-full p-3 text-slate-400 transition hover:bg-white/10 hover:text-white"
      >
        <X size={22} />
      </button>

      <p className={`mb-2 text-sm font-medium ${accent}`}>
        {onBreak ? 'Break time' : 'Focusing on'}
      </p>
      <h2 className="mb-8 max-w-md text-center text-2xl font-bold sm:text-3xl">{task.title}</h2>

      <div className="relative grid place-items-center">
        <svg width="280" height="280" viewBox="0 0 280 280" className="-rotate-90">
          <circle cx="140" cy="140" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
          <circle
            cx="140"
            cy="140"
            r={RADIUS}
            fill="none"
            stroke={stroke}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - left / total)}
            className="transition-[stroke-dashoffset] duration-1000 ease-linear"
          />
        </svg>
        <span className="absolute text-6xl font-bold tabular-nums">{format(left)}</span>
      </div>

      <div className="mt-8 flex items-center gap-3">
        <button
          onClick={() => setRunning((r) => !r)}
          className="flex items-center gap-2 rounded-full bg-indigo-500 px-7 py-3 font-semibold transition hover:bg-indigo-400 active:scale-95"
        >
          {running ? <Pause size={18} /> : <Play size={18} />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={reset}
          aria-label="Reset timer"
          className="rounded-full border border-white/15 p-3 transition hover:bg-white/10"
        >
          <RotateCcw size={18} />
        </button>
        <button
          onClick={() => {
            onComplete()
            onClose()
          }}
          className="flex items-center gap-2 rounded-full border border-emerald-400/40 px-5 py-3 text-emerald-300 transition hover:bg-emerald-400/10"
        >
          <Check size={18} /> Done
        </button>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {PRESETS.map((m) => (
          <button
            key={m}
            onClick={() => pickPreset(m)}
            disabled={running || onBreak}
            className={`rounded-full px-4 py-1.5 text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
              minutes === m && !onBreak ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {m} min
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Focus sessions completed: <span className="text-slate-300">{sessions}</span>
      </p>
    </div>
  )
}
