interface Props {
  done: number
  total: number
}

export default function ProgressCard({ done, total }: Props) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  const message =
    total === 0
      ? 'Add your first task to get started.'
      : pct === 100
        ? 'Everything is done. Nice work.'
        : `${total - done} left for today.`

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="text-sm text-slate-400">Daily progress</p>
          <p className="text-lg font-semibold">{message}</p>
        </div>
        <p className="text-3xl font-bold tabular-nums text-indigo-300">{pct}%</p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
