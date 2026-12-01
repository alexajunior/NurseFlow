import { useState } from "react"
import { ArrowRight } from "lucide-react"

interface Props {
  onSubmit: (text: string) => void
}

export function ObservationInput({ onSubmit }: Props) {
  const [text, setText] = useState("")

  const submit = () => {
    if (!text.trim()) return
    onSubmit(text.trim())
    setText("")
  }

  return (
    <section className="rounded-xl border border-border/60 bg-card p-ds-md shadow-sm md:p-ds-lg" data-oid="bafde9f631" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <label htmlFor="observation" className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="d8507ad806">
        New observation
      </label>
      <p className="mt-ds-xs text-label font-normal text-muted-foreground" data-oid="01628e92f2">
        Type it the way you'd say it at the bedside — name, vitals, allergies.
      </p>
      <textarea
        id="observation"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit()
        }}
        rows={3}
        placeholder="e.g. Maria fever 102 pulse 115, bp 118/76, sats 96, NKDA"
        className="mt-ds-md w-full resize-none rounded-lg border border-transparent bg-muted p-ds-md text-body text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none focus:ring-4 focus:ring-ring/30" data-oid="7e87646099"
      />
      <div className="mt-ds-md flex flex-col gap-ds-md md:flex-row md:items-center md:justify-between" data-oid="d6b3056cb0">
        <div className="flex flex-wrap items-center gap-ds-sm" data-oid="c129e73d23">
          <span className="text-caption font-medium text-muted-foreground" data-oid="4fc48666a4">Try:</span>
          <button
            type="button"
            onClick={() => setText("Maria fever 102.6 pulse 115, bp 104/68, sats 95, NKDA")}
            className="rounded-full px-ds-sm py-ds-xs text-caption font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" data-oid="c2c64a9b2e"
          >
            Maria, febrile
          </button>
          <button
            type="button"
            onClick={() => setText("Aisha 31yo 28 weeks pregnant temp 38.4 hr 108 rr 22 allergic to penicillin")}
            className="rounded-full px-ds-sm py-ds-xs text-caption font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" data-oid="bcf734e128"
          >
            Aisha, pregnant
          </button>
          <button
            type="button"
            onClick={() => setText("Mr Okafor 72 yo chest pain, sob, bp 86/54 pulse 128 spo2 89 rr 26")}
            className="rounded-full px-ds-sm py-ds-xs text-caption font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" data-oid="5ff2657e51"
          >
            Mr Okafor, chest pain
          </button>
        </div>
        <button
          type="button"
          onClick={submit}
          disabled={!text.trim()}
          className="ds-button ds-button-primary inline-flex w-full shrink-0 items-center justify-center gap-ds-sm md:w-auto disabled:opacity-50" data-oid="35ce84b2d1"
        >
          Run Quick Check
          <ArrowRight className="h-4 w-4" data-oid="ea26305d92" />
        </button>
      </div>
    </section>
  )
}
