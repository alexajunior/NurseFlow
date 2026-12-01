import { Users, X } from "lucide-react"
import type { TriageResult } from "../lib/triage"

interface Props {
  patients: TriageResult[]
  selectedId: string | null
  onSelect: (id: string) => void
  onRemove: (id: string) => void
}

const riskLabel = { high: "High risk", elevated: "Elevated", stable: "Stable" }

export function PatientQueue({ patients, selectedId, onSelect, onRemove }: Props) {
  return (
    <aside className="flex flex-col gap-ds-md" data-oid="c008fa744a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-center justify-between" data-oid="1b690b40a9">
        <h2 className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="078963cc27">Your queue</h2>
        <span className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="a81167ac54" data-oid-text-editable="false">
          <Users className="h-3.5 w-3.5" data-oid="e26e2d4460" />
          {patients.length} patients
        </span>
      </div>
      <ul className="-mx-ds-md flex snap-x gap-ds-sm overflow-x-auto px-ds-md pb-ds-xs md:-mx-ds-xl md:px-ds-xl xl:mx-0 xl:flex-col xl:overflow-visible xl:px-0 xl:pb-0" data-oid="32a8d3e8b5" data-oid-text-editable="false" data-oid-text-source="expression:c64a1f799df1|expression:c0e7045f9c11">
        {patients.map((p, index) => (
          <li key={p.id} className="relative w-[260px] shrink-0 snap-start xl:w-auto" data-oid="485b55e48d" data-oid-shared="true" data-oid-instance-targetable="true">
            <button
              type="button"
              data-index={index}
              data-risk={p.risk}
              aria-pressed={p.id === selectedId}
              onClick={() => onSelect(p.id)}
              className="group relative w-full overflow-hidden rounded-lg border border-border/60 bg-card py-ds-md pl-ds-lg pr-ds-md text-left shadow-sm transition-all hover:shadow-md aria-pressed:border-primary aria-pressed:ring-4 aria-pressed:ring-ring/25" data-oid="e796ed249b" data-oid-shared="true" data-oid-instance-targetable="true"
            >
              <span
                data-risk={p.risk}
                className="absolute left-ds-sm top-ds-md h-ds-lg w-1 rounded-full bg-success data-[risk=elevated]:bg-warning data-[risk=high]:bg-destructive" data-oid="7f724749fd" data-oid-shared="true" data-oid-instance-targetable="true"
              />
              <span className="flex items-center justify-between gap-ds-sm" data-oid="0c6a2f0c7d" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="font-heading text-[1.0625rem] font-semibold tracking-[-0.015em] text-foreground" data-oid="ae7c5f993c" data-oid-shared="true" data-oid-instance-targetable="true">{p.name}</span>
                <span
                  data-risk={p.risk}
                  className="rounded-full bg-success/10 px-ds-sm py-0.5 text-caption font-medium text-success data-[risk=elevated]:bg-warning/40 data-[risk=elevated]:text-warning-foreground data-[risk=high]:bg-destructive/10 data-[risk=high]:text-destructive" data-oid="9ba4be4d6f" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  {riskLabel[p.risk]}
                </span>
              </span>
              <span className="mt-ds-xs line-clamp-1 block text-label font-normal text-muted-foreground" data-oid="ce5faf153a" data-oid-shared="true" data-oid-instance-targetable="true">{p.input}</span>
              <time className="mt-ds-sm block text-caption font-medium text-muted-foreground" data-oid="d8a018570e" data-oid-shared="true" data-oid-instance-targetable="true">
                {p.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </time>
            </button>
            <button
              type="button"
              aria-label={`Remove ${p.name} from queue`}
              onClick={() => onRemove(p.id)}
              className="absolute bottom-ds-sm right-ds-sm flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive" data-oid="2ab3bbe63d" data-oid-shared="true" data-oid-instance-targetable="true"
            >
              <X className="h-4 w-4" data-oid="e590cdb113" data-oid-shared="true" data-oid-instance-targetable="true" />
            </button>
          </li>
        ))}
        {patients.length === 0 && (
          <li className="w-full rounded-lg border border-dashed border-border p-ds-lg text-center text-label text-muted-foreground" data-oid="058c2015e8">
            Queue is empty. Run a Quick Check to add a patient.
          </li>
        )}
      </ul>
    </aside>
  )
}
