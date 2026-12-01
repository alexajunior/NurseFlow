import { AlertTriangle, CheckCircle2, CircleAlert, Droplets, HeartPulse, Thermometer, Wind, Gauge } from "lucide-react"
import type { TriageResult } from "../lib/triage"

interface Props {
  result: TriageResult
}

const riskText = {
  high: { tag: "High risk", sub: "Act now — escalate to the physician." },
  elevated: { tag: "Elevated risk", sub: "Treat and keep a close eye." },
  stable: { tag: "Stable", sub: "Routine care, nothing urgent flagged." },
}

function dash(n?: number, suffix = "") {
  return n === undefined ? "—" : `${n}${suffix}`
}

export function TriageResultPanel({ result }: Props) {
  const v = result.vitals
  const RiskIcon = result.risk === "high" ? AlertTriangle : result.risk === "elevated" ? CircleAlert : CheckCircle2

  return (
    <section className="flex flex-col gap-ds-lg" data-oid="4e863a104a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div
        data-risk={result.risk}
        className="relative overflow-hidden rounded-xl bg-success p-ds-xl text-success-foreground data-[risk=elevated]:bg-warning data-[risk=elevated]:text-warning-foreground data-[risk=high]:bg-destructive data-[risk=high]:text-destructive-foreground" data-oid="d83df5ca37"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-background/10" data-oid="401843a79a" />
        <div className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-background/10" data-oid="595dc01e41" />
        <div className="relative flex items-start justify-between gap-ds-lg" data-oid="5e3eebffea">
          <div data-oid="e45e844017">
            <p className="flex items-center gap-ds-sm text-label font-semibold uppercase" data-oid="11baf66601" data-oid-text-editable="false">
              <RiskIcon className="h-5 w-5" />
              {riskText[result.risk].tag}
            </p>
            <h2 className="mt-ds-sm font-display text-[2.75rem] font-bold leading-[1.05] tracking-[-0.025em]" data-oid="2124532731">{result.headline}</h2>
            <p className="mt-ds-sm text-body opacity-90" data-oid="7ab0b89950">{riskText[result.risk].sub}</p>
          </div>
          <div className="shrink-0 text-right" data-oid="75edf071b6" data-oid-text-editable="false" data-oid-text-source="element:p|element:time|expression:ec1088cd11da">
            <p className="text-caption font-medium uppercase opacity-80" data-oid="4341e6204b">Triaged</p>
            <time className="font-heading text-[1.5rem] font-semibold" data-oid="2d23d7ca32">
              {result.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </time>
            {result.age !== undefined && <p className="mt-ds-xs text-label font-semibold opacity-90" data-oid="ca35929199" data-oid-text-editable="false" data-oid-text-source="expression:b8a5df8e7d73|text">{result.age} years</p>}
          </div>
        </div>
        <blockquote className="relative mt-ds-lg rounded-lg bg-background/15 px-ds-md py-ds-sm text-label font-normal italic" data-oid="31a8110610" data-oid-text-editable="false" data-oid-text-source="text|expression:d73cee26680c|text">“{result.input}”</blockquote>
      </div>

      <div className="grid grid-cols-5 gap-ds-sm" data-oid="4a617a1349">
        <div className="rounded-lg border border-border bg-card p-ds-md" data-oid="de709a66cb">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="f18801582e"><Thermometer className="h-3.5 w-3.5" data-oid="ebf8094833" />Temperature</p>
          <p className="mt-ds-sm font-heading text-[1.75rem] font-semibold text-foreground" data-oid="c2f650dd0c">{dash(v.tempF, "°F")}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-ds-md" data-oid="c4c1b025aa">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="06323f9a91"><HeartPulse className="h-3.5 w-3.5" data-oid="cdd5e3fcc8" />Pulse</p>
          <p className="mt-ds-sm font-heading text-[1.75rem] font-semibold text-foreground" data-oid="30482b2a05" data-oid-text-editable="false" data-oid-text-source="expression:73adbcc6118c|element:span">{dash(v.pulse)}<span className="ml-1 text-caption font-medium text-muted-foreground" data-oid="8d5bf13c8b">bpm</span></p>
        </div>
        <div className="rounded-lg border border-border bg-card p-ds-md" data-oid="caf2276558">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="f791b0165e"><Gauge className="h-3.5 w-3.5" data-oid="8eabf4fa5d" />Blood pressure</p>
          <p className="mt-ds-sm font-heading text-[1.75rem] font-semibold text-foreground" data-oid="33d63958c2">{v.systolic ? `${v.systolic}/${v.diastolic}` : "—"}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-ds-md" data-oid="cb04387b07">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="4bb8243691"><Droplets className="h-3.5 w-3.5" data-oid="08bd4900d4" />SpO₂</p>
          <p className="mt-ds-sm font-heading text-[1.75rem] font-semibold text-foreground" data-oid="c3d0de8432">{dash(v.spo2, "%")}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-ds-md" data-oid="255d2b0ea2">
          <p className="flex items-center gap-ds-xs text-caption font-medium text-muted-foreground" data-oid="4a1b2f2ee0"><Wind className="h-3.5 w-3.5" data-oid="6eb9532319" />Resp. rate</p>
          <p className="mt-ds-sm font-heading text-[1.75rem] font-semibold text-foreground" data-oid="67c7440e79" data-oid-text-editable="false" data-oid-text-source="expression:ceeed183ac7c|element:span">{dash(v.resp)}<span className="ml-1 text-caption font-medium text-muted-foreground" data-oid="0bf729cdc3">/min</span></p>
        </div>
      </div>

      <div className="grid grid-cols-[1.3fr_1fr] gap-ds-lg" data-oid="8590f95614">
        <div className="rounded-xl border border-border bg-card p-ds-lg" data-oid="67c0a9fce9">
          <h3 className="font-heading text-heading font-semibold text-foreground" data-oid="31bd0b1f10">Next steps</h3>
          <ol className="mt-ds-md flex flex-col gap-ds-sm" data-oid="4bbe45adef">
            {result.actions.map((a, index) => (
              <li key={a} className="flex items-start gap-ds-md rounded-lg bg-background px-ds-md py-ds-sm text-body text-foreground" data-oid="1a6c35bd6b" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:86f7e437faa5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-caption font-medium text-primary-foreground" data-oid="03c7f47a13" data-oid-shared="true" data-oid-instance-targetable="true">{index + 1}</span>
                {a}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl border border-border bg-secondary p-ds-lg" data-oid="07239df876">
          <h3 className="font-heading text-heading font-semibold text-secondary-foreground" data-oid="21c19840f6">Timeline</h3>
          <ol className="relative mt-ds-md flex flex-col gap-ds-lg border-l-2 border-secondary-foreground/20 pl-ds-lg" data-oid="ac163ccdc2">
            {result.timeline.map((t, index) => (
              <li key={t.at + index} className="relative" data-oid="75d94a5ecf" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="absolute -left-[1.95rem] top-1 h-3.5 w-3.5 rounded-full border-2 border-secondary bg-secondary-foreground" data-oid="e37d0901c5" data-oid-shared="true" data-oid-instance-targetable="true" />
                <time className="text-label font-semibold text-secondary-foreground" data-oid="b3c831743c" data-oid-shared="true" data-oid-instance-targetable="true">{t.at}</time>
                <p className="text-label font-normal text-secondary-foreground/80" data-oid="a9833a0b7c" data-oid-shared="true" data-oid-instance-targetable="true">{t.task}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
