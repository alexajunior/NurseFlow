import { useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import { assetPath } from "../lib/assetPath"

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
    <section className="relative overflow-hidden rounded-xl border border-border bg-card" data-oid="5187a8774d" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="grid grid-cols-[1fr_280px]" data-oid="87a94cc76e">
        <div className="p-ds-xl" data-oid="642b48a398">
          <p className="flex items-center gap-ds-xs text-caption font-medium uppercase text-primary" data-oid="58e7cb9fa1">
            <Sparkles className="h-3.5 w-3.5" data-oid="b27c6beee1" />
            New observation
          </p>
          <h1 className="mt-ds-sm font-display text-[3rem] font-bold leading-[1.05] tracking-[-0.025em] text-foreground" data-oid="4fd307cac7">
            Tell me what you see.
            <br data-oid="c3d6232746" />
            <em className="font-display italic text-primary" data-oid="a8f2b4666f">I'll sort the rest.</em>
          </h1>
          <p className="mt-ds-md max-w-xl text-body text-muted-foreground" data-oid="bee4d55fae">
            Type the way you'd say it at the bedside — name, vitals, allergies, anything notable. NurseFlow extracts the numbers, checks safety, and hands back next steps in seconds.
          </p>
        </div>
        <div className="relative bg-accent" data-oid="7f3033e024">
          <img
            src={assetPath("mercury-stock/adobe-stock-529396268-0ab76826598c.jpg")}
            alt="Nurse checking an IV drip at a patient's bedside"
            className="absolute inset-0 h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.hidden = true
            }} data-oid="b63e76ba3b"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-card via-card/10 to-transparent" data-oid="6ecf555d22" />
        </div>
      </div>
      <div className="border-t border-border bg-background p-ds-lg" data-oid="1640cf694a">
        <label htmlFor="observation" className="text-label font-semibold text-foreground" data-oid="843d680345">
          Patient observation
        </label>
        <textarea
          id="observation"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit()
          }}
          rows={3}
          placeholder="e.g. Maria fever 102 pulse 115, bp 118/76, sats 96, NKDA"
          className="mt-ds-sm w-full resize-none rounded-lg border border-input bg-card p-ds-md text-body text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30" data-oid="7e4d94055c"
        />
        <div className="mt-ds-md flex items-center justify-between gap-ds-md" data-oid="8417b6996b">
          <div className="flex flex-wrap items-center gap-ds-sm" data-oid="0faca5c31f">
            <span className="text-caption font-medium text-muted-foreground" data-oid="cb930c9079">Try:</span>
            <button
              type="button"
              onClick={() => setText("Maria fever 102.6 pulse 115, bp 104/68, sats 95, NKDA")}
              className="rounded-full border border-border bg-card px-ds-md py-ds-xs text-caption font-medium text-foreground transition-colors hover:border-primary hover:text-primary" data-oid="412c89458e"
            >
              Maria, febrile
            </button>
            <button
              type="button"
              onClick={() => setText("Aisha 31yo 28 weeks pregnant temp 38.4 hr 108 rr 22 allergic to penicillin")}
              className="rounded-full border border-border bg-card px-ds-md py-ds-xs text-caption font-medium text-foreground transition-colors hover:border-primary hover:text-primary" data-oid="4ef951a37d"
            >
              Aisha, pregnant
            </button>
            <button
              type="button"
              onClick={() => setText("Mr Okafor 72 yo chest pain, sob, bp 86/54 pulse 128 spo2 89 rr 26")}
              className="rounded-full border border-border bg-card px-ds-md py-ds-xs text-caption font-medium text-foreground transition-colors hover:border-primary hover:text-primary" data-oid="79fd6055ad"
            >
              Mr Okafor, chest pain
            </button>
          </div>
          <div className="flex items-center gap-ds-md" data-oid="0248c863a9">
            <span className="text-caption font-medium text-muted-foreground" data-oid="35e9cc7e82">⌘ / Ctrl + Enter</span>
            <button type="button" onClick={submit} disabled={!text.trim()} className="ds-button ds-button-primary disabled:opacity-50" data-oid="0a746ba118">
              Run Quick Check
              <ArrowRight className="h-4 w-4" data-oid="a8b79bd54b" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
