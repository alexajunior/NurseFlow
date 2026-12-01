import { triage, type RiskLevel, type TriageResult } from "./triage"

const KEY = "nurseflow.queue.v1"

export function loadPatients(fallback: TriageResult[]): TriageResult[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return fallback
    const data = JSON.parse(raw) as TriageResult[]
    return data.map((p) => ({
      ...p,
      createdAt: new Date(p.createdAt),
      history: (p.history ?? []).map((h) => ({ ...h, at: new Date(h.at) })),
    }))
  } catch {
    return fallback
  }
}

export function savePatients(patients: TriageResult[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(patients))
  } catch {
    /* storage unavailable */
  }
}

export function recheckMinutes(risk: RiskLevel) {
  return risk === "high" ? 30 : risk === "elevated" ? 60 : 240
}

export function recheckStatus(p: TriageResult, now: number): { label: string; overdue: boolean } {
  const due = p.createdAt.getTime() + recheckMinutes(p.risk) * 60000
  const diff = Math.round((due - now) / 60000)
  if (diff <= 0) return { label: `Recheck overdue ${-diff} min`, overdue: true }
  const text = diff >= 60 ? `${Math.floor(diff / 60)} h ${diff % 60} min` : `${diff} min`
  return { label: `Recheck in ${text}`, overdue: false }
}

/** Re-run the Quick Check for an existing patient, keeping their previous readings. */
export function recheckPatient(prev: TriageResult, text: string): TriageResult {
  const r = triage(text)
  return {
    ...r,
    id: prev.id,
    history: [...(prev.history ?? []), { at: prev.createdAt, vitals: prev.vitals, risk: prev.risk }],
    done: [],
  }
}

const riskLabel: Record<RiskLevel, string> = { high: "HIGH RISK", elevated: "ELEVATED", stable: "STABLE" }

export function buildHandoff(p: TriageResult): string {
  const v = p.vitals
  const vitals =
    [
      v.tempF !== undefined && `T ${v.tempF}°F`,
      v.pulse !== undefined && `HR ${v.pulse}`,
      v.systolic !== undefined && `BP ${v.systolic}/${v.diastolic}`,
      v.spo2 !== undefined && `SpO2 ${v.spo2}%`,
      v.resp !== undefined && `RR ${v.resp}`,
    ]
      .filter(Boolean)
      .join(", ") || "no vitals recorded"
  const done = p.done ?? []
  const pending = p.actions.filter((_, i) => !done.includes(i))
  const time = p.createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  return [
    `${p.name}${p.age ? `, ${p.age}y` : ""} — ${riskLabel[p.risk]} (checked ${time})`,
    `S: ${p.findings.length ? p.findings.map((f) => f.label).join(", ") : "No concerning findings"}`,
    `B: Allergies ${p.allergies.length ? p.allergies.join(", ") : p.noKnownAllergies ? "NKDA" : "unknown"}${
      p.pregnant ? `; pregnant${p.pregnancyWeeks ? ` ${p.pregnancyWeeks} wks` : ""}` : ""
    }`,
    `A: ${vitals}`,
    `R: ${pending.length ? pending.join("; ") : "All next steps completed"}`,
  ].join("\n")
}

export function buildShiftHandoff(patients: TriageResult[]): string {
  return [`NurseFlow shift handoff — ${new Date().toLocaleString()}`, ...patients.map(buildHandoff)].join("\n\n")
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
