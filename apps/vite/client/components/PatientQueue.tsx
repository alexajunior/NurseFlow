import { useState } from "react"
import { Check, ClipboardList, RotateCcw, Search, Users, X } from "lucide-react"
import type { RiskLevel, TriageResult } from "../lib/triage"
import { buildShiftHandoff, copyText, recheckStatus } from "../lib/patientStore"

interface Props {
  patients: TriageResult[]
  selectedId: string | null
  now: number
  onSelect: (id: string) => void
  onRemove: (id: string) => void
  onReset: () => void
}

const riskLabel = { high: "High risk", elevated: "Elevated", stable: "Stable" }

export function PatientQueue({ patients, selectedId, now, onSelect, onRemove, onReset }: Props) {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<RiskLevel | "all">("all")
  const [copied, setCopied] = useState(false)

  const q = query.trim().toLowerCase()
  const visible = patients.filter(
    (p) => (filter === "all" || p.risk === filter) && (!q || p.name.toLowerCase().includes(q) || p.input.toLowerCase().includes(q)),
  )
  const overdue = patients.filter((p) => recheckStatus(p, now).overdue).length

  const copyShift = async () => {
    if (await copyText(buildShiftHandoff(patients))) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <aside className="flex flex-col gap-ds-md xl:sticky xl:top-28 xl:max-h-[calc(100vh-8.5rem)] xl:self-start" data-oid="33bde0f395" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-center justify-between gap-ds-sm" data-oid="a3eb18ffd6">
        <h2 className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="fa0ddf3fe8">Your queue</h2>
        <div className="flex items-center gap-ds-sm" data-oid="8d38214807" data-oid-text-editable="false" data-oid-text-source="expression:78cb6b440963|element:span">
          {overdue > 0 && (
            <span className="rounded-full bg-destructive/10 px-ds-sm py-0.5 text-caption font-semibold text-destructive" data-oid="d896730f79" data-oid-text-editable="false" data-oid-text-source="expression:ba2fff4051e9|text">{overdue} overdue</span>
          )}
          <span className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="741c89de8c" data-oid-text-editable="false">
            <Users className="h-3.5 w-3.5" data-oid="6ce64de0ca" />
            {patients.length}
          </span>
        </div>
      </div>

      <div className="relative" data-oid="7cf4613c14">
        <Search className="pointer-events-none absolute left-ds-md top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" data-oid="bf82e60db8" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name or note"
          aria-label="Search patients"
          className="w-full rounded-full border border-card/70 bg-card/75 py-ds-sm pl-ds-xl pr-ds-md text-label text-foreground backdrop-blur-xl placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-4 focus:ring-ring/25" data-oid="682c8b6ef2"
        />
      </div>

      <div role="tablist" aria-label="Filter by risk" className="flex rounded-full bg-secondary/60 p-0.5" data-oid="a6f248022f">
        <button type="button" role="tab" aria-selected={filter === "all"} onClick={() => setFilter("all")} className="flex-1 rounded-full py-ds-xs text-caption font-medium text-muted-foreground transition-colors aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-sm" data-oid="b7aa509ad9">
          All
        </button>
        <button type="button" role="tab" aria-selected={filter === "high"} onClick={() => setFilter("high")} className="flex-1 rounded-full py-ds-xs text-caption font-medium text-muted-foreground transition-colors aria-selected:bg-card aria-selected:text-destructive aria-selected:shadow-sm" data-oid="9b7a050d4f">
          High
        </button>
        <button type="button" role="tab" aria-selected={filter === "elevated"} onClick={() => setFilter("elevated")} className="flex-1 rounded-full py-ds-xs text-caption font-medium text-muted-foreground transition-colors aria-selected:bg-card aria-selected:text-warning-foreground aria-selected:shadow-sm" data-oid="3f7313ed1e">
          Elevated
        </button>
        <button type="button" role="tab" aria-selected={filter === "stable"} onClick={() => setFilter("stable")} className="flex-1 rounded-full py-ds-xs text-caption font-medium text-muted-foreground transition-colors aria-selected:bg-card aria-selected:text-success aria-selected:shadow-sm" data-oid="16badfb61d">
          Stable
        </button>
      </div>

      <ul className="-mx-ds-md flex snap-x gap-ds-sm overflow-x-auto px-ds-md pb-ds-xs md:-mx-ds-xl md:px-ds-xl xl:-mx-1 xl:min-h-0 xl:flex-1 xl:flex-col xl:overflow-y-auto xl:overflow-x-visible xl:p-1" data-oid="044bfee25d" data-oid-text-editable="false" data-oid-text-source="expression:85ee8db8664e|expression:dfaf95b83146|expression:8fb35e2c73fa">
        {visible.map((p, index) => {
          const status = recheckStatus(p, now)
          return (
            <li key={p.id} className="relative w-[260px] shrink-0 snap-start xl:w-auto" data-oid="222f9535d5" data-oid-shared="true" data-oid-instance-targetable="true">
              <button
                type="button"
                data-index={index}
                data-risk={p.risk}
                aria-pressed={p.id === selectedId}
                onClick={() => onSelect(p.id)}
                className="group relative w-full overflow-hidden rounded-lg border border-card/70 bg-card/75 py-ds-md pl-ds-lg pr-ds-md text-left shadow-sm backdrop-blur-xl transition-all hover:shadow-md aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:ring-4 aria-pressed:ring-ring/25" data-oid="5d7cc783ef" data-oid-shared="true" data-oid-instance-targetable="true"
              >
                <span
                  data-risk={p.risk}
                  className="absolute left-ds-sm top-ds-md h-ds-lg w-1 rounded-full bg-success data-[risk=elevated]:bg-warning data-[risk=high]:bg-destructive" data-oid="b4f81acf83" data-oid-shared="true" data-oid-instance-targetable="true"
                />
                <span className="flex items-center justify-between gap-ds-sm" data-oid="3392f22458" data-oid-shared="true" data-oid-instance-targetable="true">
                  <span className="font-heading text-[1.0625rem] font-semibold tracking-[-0.015em] text-foreground" data-oid="042494b09d" data-oid-shared="true" data-oid-instance-targetable="true">{p.name}</span>
                  <span
                    data-risk={p.risk}
                    className="rounded-full bg-success/10 px-ds-sm py-0.5 text-caption font-medium text-success data-[risk=elevated]:bg-warning/40 data-[risk=elevated]:text-warning-foreground data-[risk=high]:bg-destructive/10 data-[risk=high]:text-destructive" data-oid="6db7c7f422" data-oid-shared="true" data-oid-instance-targetable="true"
                  >
                    {riskLabel[p.risk]}
                  </span>
                </span>
                <span className="mt-ds-xs line-clamp-1 block text-label font-normal text-muted-foreground" data-oid="5c4f083121" data-oid-shared="true" data-oid-instance-targetable="true">{p.input}</span>
                <span className="mt-ds-sm flex items-center gap-ds-sm pr-ds-xl" data-oid="c91a09a1ba" data-oid-shared="true" data-oid-instance-targetable="true">
                  <time className="text-caption font-medium text-muted-foreground" data-oid="60156a8095" data-oid-shared="true" data-oid-instance-targetable="true">
                    {p.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </time>
                  <span
                    data-overdue={status.overdue}
                    className="text-caption font-medium text-muted-foreground data-[overdue=true]:font-semibold data-[overdue=true]:text-destructive" data-oid="e04b26278a" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:abb51a0c55c2"
                  >
                    · {status.label}
                  </span>
                </span>
              </button>
              <button
                type="button"
                aria-label={`Remove ${p.name} from queue`}
                onClick={() => onRemove(p.id)}
                className="absolute bottom-ds-sm right-ds-sm flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive" data-oid="dd269e3346" data-oid-shared="true" data-oid-instance-targetable="true"
              >
                <X className="h-4 w-4" data-oid="4b98fe3a29" data-oid-shared="true" data-oid-instance-targetable="true" />
              </button>
            </li>
          )
        })}
        {patients.length === 0 && (
          <li className="w-full rounded-lg border border-dashed border-border p-ds-lg text-center text-label text-muted-foreground" data-oid="fbf7c8f6f4">
            Queue is empty. Run a Quick Check to add a patient.
          </li>
        )}
        {patients.length > 0 && visible.length === 0 && (
          <li className="w-full rounded-lg border border-dashed border-border p-ds-lg text-center text-label text-muted-foreground" data-oid="36d994b4d0">
            No patients match this filter.
          </li>
        )}
      </ul>

      <div className="flex items-center gap-ds-sm" data-oid="2757507e13">
        <button
          type="button"
          onClick={copyShift}
          disabled={patients.length === 0}
          className="ds-button ds-button-secondary inline-flex flex-1 items-center justify-center gap-ds-sm disabled:opacity-50" data-oid="83b7613405" data-oid-text-editable="false" data-oid-text-source="expression:9eb3b1e30d4b|expression:2454b3415bf0"
        >
          {copied ? <Check className="h-4 w-4" data-oid="9a72c588dd" /> : <ClipboardList className="h-4 w-4" data-oid="cde4b87ab7" />}
          {copied ? "Copied" : "Copy shift handoff"}
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="Reset to sample patients"
          title="Reset to sample patients"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/60 text-muted-foreground transition-colors hover:text-foreground" data-oid="67912d792e"
        >
          <RotateCcw className="h-4 w-4" data-oid="a19baf115d" />
        </button>
      </div>
    </aside>
  )
}
