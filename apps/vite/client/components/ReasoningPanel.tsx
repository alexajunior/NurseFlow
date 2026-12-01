import { Brain, ShieldCheck, ShieldAlert, ShieldQuestion } from "lucide-react"
import type { TriageResult } from "../lib/triage"

interface Props {
  result: TriageResult
}

const stepTitles = ["Extract identity & vitals", "Classify risk", "Check safety factors", "Explain the decision"]

export function ReasoningPanel({ result }: Props) {
  return (
    <aside className="flex flex-col gap-ds-lg xl:sticky xl:top-28 xl:-mx-1 xl:max-h-[calc(100vh-8.5rem)] xl:self-start xl:overflow-y-auto xl:p-1" data-oid="0d5547a4ee" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:9b755ffb252f|element:p">
      <div className="rounded-xl border border-card/70 bg-card/75 p-ds-lg shadow-sm backdrop-blur-xl" data-oid="b2d1276f88">
        <h2 className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="704685dc63">Safety checks</h2>
        <ul className="mt-ds-md flex flex-col gap-ds-sm" data-oid="0a67710c92">
          {result.safety.map((s, index) => (
            <li
              key={s.label}
              data-index={index}
              data-status={s.status}
              className="flex items-start gap-ds-sm py-ds-xs" data-oid="1450872317" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:a25a5625abd1|element:div"
            >
              {s.status === "clear" ? (
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" data-oid="9153f8c113" data-oid-shared="true" />
              ) : s.status === "caution" ? (
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent-foreground" data-oid="9fe65b5dce" data-oid-shared="true" />
              ) : (
                <ShieldQuestion className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" data-oid="3c2ec48e8c" data-oid-shared="true" />
              )}
              <div data-oid="0a3541696d" data-oid-shared="true" data-oid-instance-targetable="true">
                <p className="text-label font-semibold text-foreground" data-oid="17724bdfb7" data-oid-shared="true" data-oid-instance-targetable="true">{s.label}</p>
                <p className="text-label font-normal text-muted-foreground" data-oid="5da8f5c44c" data-oid-shared="true" data-oid-instance-targetable="true">{s.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-gradient-to-br from-foreground via-foreground to-accent-foreground p-ds-lg text-background shadow-lg" data-oid="82ab242244">
        <h2 className="flex items-center gap-ds-sm font-heading text-[1.25rem] font-semibold tracking-[-0.02em]" data-oid="547a3ed0b2">
          <Brain className="h-5 w-5 text-ring" data-oid="4c1b6bab6e" />
          How I got here
        </h2>
        <ol className="mt-ds-md flex flex-col gap-ds-md" data-oid="a7dc692674">
          {result.reasoning.map((r, index) => (
            <li key={index} className="flex gap-ds-md" data-oid="efce5662db" data-oid-shared="true" data-oid-instance-targetable="true">
              <span className="font-display text-[1.25rem] font-bold leading-none text-ring" data-oid="1ab2f074ac" data-oid-shared="true" data-oid-instance-targetable="true">{index + 1}</span>
              <div data-oid="de6fe55413" data-oid-shared="true" data-oid-instance-targetable="true">
                <p className="text-caption font-medium uppercase text-background/60" data-oid="acbb33304c" data-oid-shared="true" data-oid-instance-targetable="true">{stepTitles[index]}</p>
                <p className="mt-ds-xs text-label font-normal" data-oid="3d85be9825" data-oid-shared="true" data-oid-instance-targetable="true">{r}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {result.findings.length > 0 && (
        <div className="rounded-xl border border-card/70 bg-card/75 p-ds-lg shadow-sm backdrop-blur-xl" data-oid="d5e9a6da15">
          <h2 className="font-heading text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground" data-oid="6393180d29">Flagged findings</h2>
          <ul className="mt-ds-md flex flex-col gap-ds-sm" data-oid="698ed4f308">
            {result.findings.map((f, index) => (
              <li key={f.label + index} className="flex items-center justify-between gap-ds-sm border-b border-border pb-ds-sm last:border-b-0 last:pb-0" data-oid="ef13b07791" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="text-label font-semibold text-foreground" data-oid="28a8ff44ec" data-oid-shared="true" data-oid-instance-targetable="true">{f.label}</span>
                <span
                  data-level={f.level}
                  className="text-caption font-medium text-success data-[level=elevated]:text-warning-foreground data-[level=high]:text-destructive" data-oid="f24a358037" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  {f.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-caption font-medium text-muted-foreground" data-oid="0da08adc9a">
        Decision support only, based on WHO-aligned thresholds. Always follow your facility's protocols and clinical judgement.
      </p>
    </aside>
  )
}
