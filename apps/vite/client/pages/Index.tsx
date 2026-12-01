import { useMemo, useState } from "react"
import { AppHeader } from "../components/AppHeader"
import { PatientQueue } from "../components/PatientQueue"
import { ObservationInput } from "../components/ObservationInput"
import { TriageResultPanel } from "../components/TriageResultPanel"
import { ReasoningPanel } from "../components/ReasoningPanel"
import { triage, riskOrder, type TriageResult } from "../lib/triage"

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
  const [patients, setPatients] = useState<TriageResult[]>(initial)
  const [selectedId, setSelectedId] = useState<string | null>(initial[0].id)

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

  const handleSubmit = (text: string) => {
    const r = triage(text)
    setPatients((prev) => [r, ...prev])
    setSelectedId(r.id)
  }

  return (
    <main className="min-h-screen bg-background bg-[radial-gradient(ellipse_at_top_left,var(--accent),transparent_45%),radial-gradient(ellipse_at_bottom_right,var(--secondary),transparent_40%)]" data-oid="889969cd11" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <AppHeader counts={counts} />
      <div className="mx-auto grid max-w-[1840px] grid-cols-1 gap-ds-xl px-ds-xl py-ds-xl xl:grid-cols-[320px_1fr_400px]" data-oid="7bdde293a9" data-oid-text-editable="false">
        <PatientQueue patients={sorted} selectedId={selected?.id ?? null} onSelect={setSelectedId} />
        <div className="flex min-w-0 flex-col gap-ds-xl" data-oid="0ac3bbee39" data-oid-text-editable="false">
          <ObservationInput onSubmit={handleSubmit} />
          {selected && <TriageResultPanel result={selected} />}
        </div>
        {selected && <ReasoningPanel result={selected} />}
      </div>
    </main>
  )
}
