import { Users } from "lucide-react"
import type { TriageResult } from "../lib/triage"

interface Props {
  patients: TriageResult[]
  selectedId: string | null
  onSelect: (id: string) => void
}

const riskLabel = { high: "High risk", elevated: "Elevated", stable: "Stable" }

export function PatientQueue({ patients, selectedId, onSelect }: Props) {
  return (
    <aside className="flex flex-col gap-ds-md" data-oid="c008fa744a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-center justify-between" data-oid="1b690b40a9">
        <h2 className="font-heading text-[1.25rem] font-semibold text-foreground" data-oid="078963cc27">Your queue</h2>
        <span className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="a81167ac54" data-oid-text-editable="false">
          <Users className="h-3.5 w-3.5" data-oid="e26e2d4460" />
          {patients.length} patients
        </span>
      </div>
      <p className="text-label font-normal text-muted-foreground" data-oid="a8493e4eed">Sorted by risk, then most recent. Pick a patient to revisit their Quick Check.</p>
      <ul className="flex flex-col gap-ds-sm" data-oid="32a8d3e8b5">
        {patients.map((p, index) => (
          <li key={p.id} data-oid="485b55e48d" data-oid-shared="true" data-oid-instance-targetable="true">
            <button
              type="button"
              data-index={index}
              data-risk={p.risk}
              aria-pressed={p.id === selectedId}
              onClick={() => onSelect(p.id)}
              className="group relative w-full overflow-hidden rounded-lg border border-border bg-card py-ds-md pl-ds-lg pr-ds-md text-left transition-colors hover:border-primary/40 aria-pressed:border-primary aria-pressed:bg-primary/5" data-oid="e796ed249b" data-oid-shared="true" data-oid-instance-targetable="true"
            >
              <span
                data-risk={p.risk}
                className="absolute inset-y-0 left-0 w-1.5 bg-success data-[risk=elevated]:bg-warning data-[risk=high]:bg-destructive" data-oid="7f724749fd" data-oid-shared="true" data-oid-instance-targetable="true"
              />
              <span className="flex items-center justify-between gap-ds-sm" data-oid="0c6a2f0c7d" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="font-heading text-[1.125rem] font-semibold text-foreground" data-oid="ae7c5f993c" data-oid-shared="true" data-oid-instance-targetable="true">{p.name}</span>
                <span
                  data-risk={p.risk}
                  className="rounded-full bg-success/10 px-ds-sm py-0.5 text-caption font-medium text-success data-[risk=elevated]:bg-warning/40 data-[risk=elevated]:text-warning-foreground data-[risk=high]:bg-destructive/10 data-[risk=high]:text-destructive" data-oid="9ba4be4d6f" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  {riskLabel[p.risk]}
                </span>
              </span>
              <span className="mt-ds-xs line-clamp-2 block text-label font-normal text-muted-foreground" data-oid="ce5faf153a" data-oid-shared="true" data-oid-instance-targetable="true">{p.input}</span>
              <time className="mt-ds-sm block text-caption font-medium text-muted-foreground" data-oid="d8a018570e" data-oid-shared="true" data-oid-instance-targetable="true">
                {p.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </time>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
