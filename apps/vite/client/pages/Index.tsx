import { useEffect, useMemo, useState } from "react"
import { AppHeader } from "../components/AppHeader"
import { PatientQueue } from "../components/PatientQueue"
import { ObservationInput } from "../components/ObservationInput"
import { TriageResultPanel } from "../components/TriageResultPanel"
import { ReasoningPanel } from "../components/ReasoningPanel"
import { triage, riskOrder, type TriageResult } from "../lib/triage"
import { loadPatients, recheckPatient, savePatients } from "../lib/patientStore"

function seed(text: string, minutesAgo: number): TriageResult {
  const r = triage(text)
  r.createdAt = new Date(Date.now() - minutesAgo * 60000)
  return r
}

const initial: TriageResult[] = [
  seed("Maria fever 102.6 pulse 115, bp 104/68, sats 95, NKDA", 4),
  seed("Tomas 54 yo temp 100.8 hr 96 bp 132/84 spo2 97 rr 18 male, allergic to ibuprofen", 22),
  seed("Grace 68yo temp 98.4 pulse 74 bp 126/80 sats 98 rr 14 NKDA, mild headache", 41),
  seed("Mr Chen 61 yo male pulse 88 bp 166/94 spo2 94 rr 19", 58),
]

export default function Index() {
  const [patients, setPatients] = useState<TriageResult[]>(() => loadPatients(initial))
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => savePatients(patients), [patients])
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])

  const sorted = useMemo(
    () =>
      [...patients].sort(
        (a, b) => riskOrder[b.risk] - riskOrder[a.risk] || b.createdAt.getTime() - a.createdAt.getTime(),
      ),
    [patients],
  )
  const selected = patients.find((p) => p.id === selectedId) ?? sorted[0]
  const counts = {
    high: patients.filter((p) => p.risk === "high").length,
    elevated: patients.filter((p) => p.risk === "elevated").length,
    stable: patients.filter((p) => p.risk === "stable").length,
  }

  const editing = patients.find((p) => p.id === editingId) ?? null

  const handleSubmit = (text: string) => {
    setNow(Date.now())
    if (editingId) {
      setPatients((prev) => prev.map((p) => (p.id === editingId ? recheckPatient(p, text) : p)))
      setSelectedId(editingId)
      setEditingId(null)
      return
    }
    const r = triage(text)
    setPatients((prev) => [r, ...prev])
    setSelectedId(r.id)
  }

  const handleToggleStep = (id: string, index: number) => {
    setPatients((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p
        const done = p.done ?? []
        return { ...p, done: done.includes(index) ? done.filter((i) => i !== index) : [...done, index] }
      }),
    )
  }

  const handleReset = () => {
    setPatients(initial.map((p) => ({ ...p, done: [], history: [] })))
    setSelectedId(null)
    setEditingId(null)
  }

  const handleRemove = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id))
    if (id === selectedId) setSelectedId(null)
    if (id === editingId) setEditingId(null)
  }

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background" data-oid="889969cd11" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <AppHeader counts={counts} />
      <div className="pointer-events-none fixed inset-0 overflow-hidden" data-oid="6c4b76cbfc">
        <div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-primary/20 blur-3xl" data-oid="2a4fe5d5c4" />
        <div className="absolute -right-32 top-1/4 h-[520px] w-[520px] rounded-full bg-success/15 blur-3xl" data-oid="fef3fb2a9d" />
        <div className="absolute -bottom-48 left-1/3 h-[560px] w-[560px] rounded-full bg-warning/30 blur-3xl" data-oid="19bbab1053" />
      </div>
      <div className="relative mx-auto grid max-w-[1840px] grid-cols-1 gap-ds-lg px-ds-md py-ds-lg md:gap-ds-xl md:px-ds-xl md:py-ds-xl xl:grid-cols-[320px_1fr_400px]" data-oid="7bdde293a9" data-oid-text-editable="false">
        <PatientQueue patients={sorted} selectedId={selected?.id ?? null} now={now} onSelect={setSelectedId} onRemove={handleRemove} onReset={handleReset} />
        <div className="order-first flex min-w-0 flex-col gap-ds-lg md:gap-ds-xl xl:order-none" data-oid="0ac3bbee39" data-oid-text-editable="false">
          <ObservationInput editing={editing} onSubmit={handleSubmit} onCancelEdit={() => setEditingId(null)} />
          {selected && (
            <TriageResultPanel
              result={selected}
              onEdit={() => setEditingId(selected.id)}
              onToggleStep={(i) => handleToggleStep(selected.id, i)}
            />
          )}
        </div>
        {selected && <ReasoningPanel result={selected} />}
      </div>
    </main>
  )
}
