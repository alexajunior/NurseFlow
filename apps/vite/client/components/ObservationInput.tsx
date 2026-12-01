import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, X } from "lucide-react"
import { triage, type TriageResult } from "../lib/triage"

interface Props {
  editing: TriageResult | null
  onSubmit: (text: string) => void
  onCancelEdit: () => void
}

const riskLabel = { high: "Likely high risk", elevated: "Likely elevated", stable: "Looks stable" }

export function ObservationInput({ editing, onSubmit, onCancelEdit }: Props) {
  const [text, setText] = useState("")
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!editing) return
    setText(editing.input)
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    ref.current?.focus()
  }, [editing?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const preview = useMemo(() => (text.trim().length > 2 ? triage(text) : null), [text])

  const submit = () => {
    if (!text.trim()) return
    onSubmit(text.trim())
    setText("")
  }

  const cancel = () => {
    setText("")
    onCancelEdit()
  }

  const v = preview?.vitals

  return (
    <section
      data-editing={editing ? "true" : "false"}
      className="rounded-xl border border-card/70 bg-gradient-to-br from-accent via-card/90 to-card/80 p-ds-md shadow-sm backdrop-blur-xl data-[editing=true]:border-primary data-[editing=true]:ring-4 data-[editing=true]:ring-ring/25 md:p-ds-lg" data-oid="77fba82ab9" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:textarea|expression:27e1a3aec7f9|element:div"
    >
      <div className="flex items-start justify-between gap-ds-md" data-oid="cae96259e5" data-oid-text-editable="false" data-oid-text-source="element:div|expression:1b4ab961a68d">
        <div data-oid="5c5f109b4d">
          <label htmlFor="observation" className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="bcf734e128">
            {editing ? `Recheck ${editing.name}` : "New observation"}
          </label>
          <p className="mt-ds-xs text-label font-normal text-muted-foreground" data-oid="b782047d21">
            {editing
              ? "Update the note with new readings. Previous vitals are kept for comparison."
              : "Type it the way you measured it — name, vitals, allergies."}
          </p>
        </div>
        {editing && (
          <button
            type="button"
            onClick={cancel}
            aria-label="Cancel recheck"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-foreground" data-oid="414f89a897"
          >
            <X className="h-4 w-4" data-oid="30d08c75ba" />
          </button>
        )}
      </div>
      <textarea
        ref={ref}
        id="observation"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit()
          if (e.key === "Escape" && editing) cancel()
        }}
        rows={3}
        placeholder="e.g. Maria fever 102 pulse 115, bp 118/76, sats 96, NKDA"
        className="mt-ds-md w-full resize-none rounded-lg border border-transparent bg-muted p-ds-md text-body text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none focus:ring-4 focus:ring-ring/30" data-oid="3899a26c5b"
      />

      {preview && v && (
        <div className="mt-ds-sm flex flex-wrap items-center gap-ds-xs" aria-live="polite" data-oid="b63c5a03b8" data-oid-text-editable="false" data-oid-text-source="element:span|element:span|element:span|expression:a95c84cf520c|expression:d8d4eb93ed7e|expression:16ab545e1851|expression:f145d5e92b0e|expression:238ed9b36432|expression:2e480e0a169d|expression:acd44708c0d3">
          <span className="text-caption font-medium text-muted-foreground" data-oid="e3539349bf">Detected:</span>
          <span
            data-risk={preview.risk}
            className="rounded-full bg-success/10 px-ds-sm py-0.5 text-caption font-semibold text-success data-[risk=elevated]:bg-warning/40 data-[risk=elevated]:text-warning-foreground data-[risk=high]:bg-destructive/10 data-[risk=high]:text-destructive" data-oid="4bdea147ce"
          >
            {riskLabel[preview.risk]}
          </span>
          <span className="rounded-full bg-muted px-ds-sm py-0.5 text-caption font-medium text-foreground" data-oid="fe5f8a04f9">{preview.name}</span>
          {v.tempF !== undefined && <span className="rounded-full bg-muted px-ds-sm py-0.5 text-caption font-medium text-foreground" data-oid="bfa5cd6677" data-oid-text-editable="false" data-oid-text-source="expression:c0a6ca0886a5|text">{v.tempF}°F</span>}
          {v.pulse !== undefined && <span className="rounded-full bg-muted px-ds-sm py-0.5 text-caption font-medium text-foreground" data-oid="1435db3f7a" data-oid-text-editable="false" data-oid-text-source="text|expression:dacde27cc059">HR {v.pulse}</span>}
          {v.systolic !== undefined && <span className="rounded-full bg-muted px-ds-sm py-0.5 text-caption font-medium text-foreground" data-oid="2fe263b59e" data-oid-text-editable="false" data-oid-text-source="text|expression:58157a3da7d7|text|expression:ea70ae850a2a">BP {v.systolic}/{v.diastolic}</span>}
          {v.spo2 !== undefined && <span className="rounded-full bg-muted px-ds-sm py-0.5 text-caption font-medium text-foreground" data-oid="384d05a5d0" data-oid-text-editable="false" data-oid-text-source="text|expression:4068907d8c6f|text">SpO₂ {v.spo2}%</span>}
          {v.resp !== undefined && <span className="rounded-full bg-muted px-ds-sm py-0.5 text-caption font-medium text-foreground" data-oid="97dd206e88" data-oid-text-editable="false" data-oid-text-source="text|expression:f7c5497280f3">RR {v.resp}</span>}
          {preview.allergies.length > 0 && <span className="rounded-full bg-accent px-ds-sm py-0.5 text-caption font-medium text-accent-foreground" data-oid="525026b8c9" data-oid-text-editable="false" data-oid-text-source="text|expression:0a0b96d6487c">Allergy: {preview.allergies.join(", ")}</span>}
          {preview.pregnant && <span className="rounded-full bg-accent px-ds-sm py-0.5 text-caption font-medium text-accent-foreground" data-oid="fe41891665">Pregnant</span>}
        </div>
      )}

      <div className="mt-ds-md flex flex-col gap-ds-md md:flex-row md:items-center md:justify-between" data-oid="c5362774bd">
        <div className="flex flex-wrap items-center gap-ds-sm" data-oid="73dbe7ae80">
          <span className="text-caption font-medium text-muted-foreground" data-oid="398ed73b5d">Try:</span>
          <button
            type="button"
            onClick={() => setText("Maria fever 102.6 pulse 115, bp 104/68, sats 95, NKDA")}
            className="rounded-full px-ds-sm py-ds-xs text-caption font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" data-oid="2fbf9e84c7"
          >
            Maria, febrile
          </button>
          <button
            type="button"
            onClick={() => setText("Aisha 31yo 28 weeks pregnant temp 38.4 hr 108 rr 22 allergic to penicillin")}
            className="rounded-full px-ds-sm py-ds-xs text-caption font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" data-oid="9c411f2442"
          >
            Aisha, pregnant
          </button>
          <button
            type="button"
            onClick={() => setText("Mr Okafor 72 yo chest pain, sob, bp 86/54 pulse 128 spo2 89 rr 26")}
            className="rounded-full px-ds-sm py-ds-xs text-caption font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" data-oid="f8d4792022"
          >
            Mr Okafor, chest pain
          </button>
        </div>
        <button
          type="button"
          onClick={submit}
          disabled={!text.trim()}
          className="ds-button ds-button-primary inline-flex w-full shrink-0 items-center justify-center gap-ds-sm disabled:opacity-50 md:w-auto" data-oid="3dad275ebc" data-oid-text-editable="false"
        >
          {editing ? "Update Quick Check" : "Run Quick Check"}
          <ArrowRight className="h-4 w-4" data-oid="5b55c92fcd" />
        </button>
      </div>
    </section>
  )
}
