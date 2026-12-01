import { useState } from "react"
import { AlertTriangle, Check, CheckCircle2, CircleAlert, ClipboardCopy, Droplets, HeartPulse, History, Pencil, Thermometer, Wind, Gauge } from "lucide-react"
import type { TriageResult } from "../lib/triage"
import { buildHandoff, copyText } from "../lib/patientStore"

interface Props {
  result: TriageResult
  onEdit: () => void
  onToggleStep: (index: number) => void
}

function Was({ now, before }: { now?: string; before?: string }) {
  if (before === undefined || before === now) return null
  return <p className="mt-ds-xs text-caption font-medium text-muted-foreground" data-oid="937cd3341d" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="text|expression:51de2b835bd3">was {before}</p>
}

function str(n?: number, suffix = "") {
  return n === undefined ? undefined : `${n}${suffix}`
}

const riskText = {
  high: { tag: "High risk", sub: "Act now — escalate to the physician." },
  elevated: { tag: "Elevated risk", sub: "Treat and keep a close eye." },
  stable: { tag: "Stable", sub: "Routine care, nothing urgent flagged." },
}

function dash(n?: number, suffix = "") {
  return n === undefined ? "—" : `${n}${suffix}`
}

export function TriageResultPanel({ result, onEdit, onToggleStep }: Props) {
  const v = result.vitals
  const prev = result.history && result.history.length > 0 ? result.history[result.history.length - 1].vitals : undefined
  const done = result.done ?? []
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (await copyText(buildHandoff(result))) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }
  const RiskIcon = result.risk === "high" ? AlertTriangle : result.risk === "elevated" ? CircleAlert : CheckCircle2

  return (
    <section className="flex flex-col gap-ds-lg" data-oid="4e863a104a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div
        data-risk={result.risk}
        className="rounded-xl border border-card/70 bg-gradient-to-br from-success/15 via-card/90 to-card/80 p-ds-lg text-foreground shadow-sm backdrop-blur-xl data-[risk=elevated]:from-warning/45 data-[risk=high]:from-destructive/15 md:p-ds-xl" data-oid="d83df5ca37"
      >
        <div className="flex flex-col-reverse gap-ds-md sm:flex-row sm:items-start sm:justify-between sm:gap-ds-lg" data-oid="5e3eebffea">
          <div data-oid="e45e844017">
            <p data-risk={result.risk} className="flex items-center gap-ds-sm w-fit rounded-full bg-success/10 px-ds-md py-ds-xs text-label font-semibold text-success data-[risk=elevated]:bg-warning/40 data-[risk=elevated]:text-warning-foreground data-[risk=high]:bg-destructive/10 data-[risk=high]:text-destructive" data-oid="11baf66601" data-oid-text-editable="false">
              <RiskIcon className="h-5 w-5" />
              {riskText[result.risk].tag}
            </p>
            <h2 className="mt-ds-md font-display text-[1.75rem] font-bold md:text-[2.25rem] leading-[1.1] tracking-[-0.03em]" data-oid="2124532731">{result.headline}</h2>
            <p className="mt-ds-xs text-body text-muted-foreground" data-oid="7ab0b89950">{riskText[result.risk].sub}</p>
          </div>
          <div className="flex shrink-0 items-baseline gap-ds-sm sm:block sm:text-right" data-oid="75edf071b6" data-oid-text-editable="false" data-oid-text-source="element:p|element:time|expression:3314972732bc">
            <p className="text-caption font-medium uppercase text-muted-foreground" data-oid="4341e6204b">Checked</p>
            <time className="font-heading text-label font-semibold sm:text-[1.25rem]" data-oid="2d23d7ca32">
              {result.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </time>
            {result.age !== undefined && <p className="mt-ds-xs text-label font-normal text-muted-foreground" data-oid="ca35929199" data-oid-text-editable="false" data-oid-text-source="expression:b8a5df8e7d73|text">{result.age} years</p>}
          </div>
        </div>
        <blockquote className="mt-ds-md border-t border-border pt-ds-md text-label font-normal italic text-muted-foreground" data-oid="31a8110610" data-oid-text-editable="false" data-oid-text-source="text|expression:d73cee26680c|text">“{result.input}”</blockquote>
        <div className="mt-ds-md flex flex-wrap items-center gap-ds-sm" data-oid="bfe9ffd40a" data-oid-text-editable="false" data-oid-text-source="element:button|element:button|expression:fb0f600a6fb9">
          <button type="button" onClick={onEdit} className="ds-button ds-button-primary inline-flex items-center gap-ds-sm" data-oid="67c7440e79">
            <Pencil className="h-4 w-4" data-oid="05553706c5" />
            Edit & recheck
          </button>
          <button type="button" onClick={copy} className="ds-button ds-button-secondary inline-flex items-center gap-ds-sm" data-oid="cc8ea5a570" data-oid-text-editable="false" data-oid-text-source="expression:eabb13ae32da|expression:cc57de2c7b79">
            {copied ? <Check className="h-4 w-4" data-oid="fcca6f6069" /> : <ClipboardCopy className="h-4 w-4" data-oid="02658d0ca0" />}
            {copied ? "Copied" : "Copy SBAR handoff"}
          </button>
          {result.history && result.history.length > 0 && (
            <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="27b5fce45b" data-oid-text-editable="false">
              <History className="h-3.5 w-3.5" data-oid="a1a499ae1d" />
              Rechecked {result.history.length}× · last was {result.history[result.history.length - 1].risk}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-card/70 bg-border/50 shadow-sm sm:grid-cols-5" data-oid="4a617a1349">
        <div className="bg-card/85 px-ds-md py-ds-md md:px-ds-lg" data-oid="de709a66cb" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:653d7f326745">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="f18801582e"><Thermometer className="h-3.5 w-3.5 text-warning-foreground" data-oid="ebf8094833" />Temperature</p>
          <p className="mt-ds-xs font-heading text-[1.375rem] md:text-[1.5rem] font-semibold text-foreground" data-oid="c2f650dd0c">{dash(v.tempF, "°F")}</p>
          {prev && <Was now={str(v.tempF, "°F")} before={str(prev.tempF, "°F")} />}
        </div>
        <div className="bg-card/85 px-ds-md py-ds-md md:px-ds-lg" data-oid="c4c1b025aa" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:94d6afa2cd97">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="06323f9a91"><HeartPulse className="h-3.5 w-3.5 text-destructive" data-oid="cdd5e3fcc8" />Pulse</p>
          <p className="mt-ds-xs font-heading text-[1.375rem] md:text-[1.5rem] font-semibold text-foreground" data-oid="30482b2a05" data-oid-text-editable="false" data-oid-text-source="expression:73adbcc6118c|element:span">{dash(v.pulse)}<span className="ml-1 text-caption font-medium text-muted-foreground" data-oid="8d5bf13c8b">bpm</span></p>
          {prev && <Was now={str(v.pulse)} before={str(prev.pulse)} />}
        </div>
        <div className="bg-card/85 px-ds-md py-ds-md md:px-ds-lg" data-oid="caf2276558" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:2b60fa7e8167">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="f791b0165e"><Gauge className="h-3.5 w-3.5 text-primary" data-oid="8eabf4fa5d" />Blood pressure</p>
          <p className="mt-ds-xs font-heading text-[1.375rem] md:text-[1.5rem] font-semibold text-foreground" data-oid="33d63958c2">{v.systolic ? `${v.systolic}/${v.diastolic}` : "—"}</p>
          {prev && <Was now={v.systolic ? `${v.systolic}/${v.diastolic}` : undefined} before={prev.systolic ? `${prev.systolic}/${prev.diastolic}` : undefined} />}
        </div>
        <div className="bg-card/85 px-ds-md py-ds-md md:px-ds-lg" data-oid="cb04387b07" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:976962a6889e">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="4bb8243691"><Droplets className="h-3.5 w-3.5 text-accent-foreground" data-oid="08bd4900d4" />SpO₂</p>
          <p className="mt-ds-xs font-heading text-[1.375rem] md:text-[1.5rem] font-semibold text-foreground" data-oid="c3d0de8432">{dash(v.spo2, "%")}</p>
          {prev && <Was now={str(v.spo2, "%")} before={str(prev.spo2, "%")} />}
        </div>
        <div className="col-span-2 bg-card/85 px-ds-md py-ds-md sm:col-span-1 md:px-ds-lg" data-oid="255d2b0ea2" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:fb5f8077ec2d">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="4a1b2f2ee0"><Wind className="h-3.5 w-3.5 text-success" data-oid="6eb9532319" />Resp. rate</p>
          <p className="mt-ds-xs font-heading text-[1.375rem] md:text-[1.5rem] font-semibold text-foreground" data-oid="641e1866fe" data-oid-text-editable="false" data-oid-text-source="expression:ceeed183ac7c|element:span">{dash(v.resp)}<span className="ml-1 text-caption font-medium text-muted-foreground" data-oid="0bf729cdc3">/min</span></p>
          {prev && <Was now={str(v.resp)} before={str(prev.resp)} />}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-ds-md md:gap-ds-lg lg:grid-cols-[1.3fr_1fr]" data-oid="8590f95614">
        <div className="rounded-xl border border-card/70 bg-card/75 p-ds-lg shadow-sm backdrop-blur-xl" data-oid="67c0a9fce9">
          <div className="flex items-center justify-between gap-ds-sm" data-oid="54dd885f2c">
            <h3 className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="31bd0b1f10">Next steps</h3>
            <p className="text-caption font-medium text-muted-foreground" data-oid="e7beb5c374" data-oid-text-editable="false" data-oid-text-source="expression:fa818ec3c357|text|expression:e8b510ba64bf|text">{done.length}/{result.actions.length} done</p>
          </div>
          <ol className="mt-ds-md flex flex-col gap-ds-sm" data-oid="4bbe45adef">
            {result.actions.map((a, index) => (
              <li key={a} data-oid="fba26a1e42" data-oid-shared="true" data-oid-instance-targetable="true">
                <button
                  type="button"
                  aria-pressed={done.includes(index)}
                  onClick={() => onToggleStep(index)}
                  className="flex w-full items-start gap-ds-md text-left text-body text-foreground transition-colors hover:text-primary aria-pressed:text-muted-foreground" data-oid="64ee350ef4" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  <span
                    data-done={done.includes(index)}
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-caption font-medium text-primary-foreground data-[done=true]:bg-success" data-oid="55c58e573c" data-oid-shared="true" data-oid-instance-targetable="true"
                  >
                    {done.includes(index) ? <Check className="h-3.5 w-3.5" data-oid="c62b4cb66f" data-oid-shared="true" /> : index + 1}
                  </span>
                  <span data-done={done.includes(index)} className="data-[done=true]:line-through" data-oid="58f6df1d52" data-oid-shared="true" data-oid-instance-targetable="true">{a}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl border border-card/70 bg-card/75 p-ds-lg shadow-sm backdrop-blur-xl" data-oid="07239df876">
          <h3 className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="21c19840f6">Timeline</h3>
          <ol className="relative mt-ds-md flex flex-col gap-ds-lg border-l-2 border-secondary-foreground/20 pl-ds-lg" data-oid="ac163ccdc2">
            {result.timeline.map((t, index) => (
              <li key={t.at + index} className="relative" data-oid="75d94a5ecf" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="absolute -left-[1.95rem] top-1 h-3.5 w-3.5 rounded-full border-2 border-card bg-secondary-foreground" data-oid="e37d0901c5" data-oid-shared="true" data-oid-instance-targetable="true" />
                <time className="text-label font-semibold text-foreground" data-oid="b3c831743c" data-oid-shared="true" data-oid-instance-targetable="true">{t.at}</time>
                <p className="text-label font-normal text-muted-foreground" data-oid="a9833a0b7c" data-oid-shared="true" data-oid-instance-targetable="true">{t.task}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
