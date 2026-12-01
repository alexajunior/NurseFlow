export type RiskLevel = "high" | "elevated" | "stable"

export interface Vitals {
  tempF?: number
  pulse?: number
  systolic?: number
  diastolic?: number
  spo2?: number
  resp?: number
}

export interface Finding {
  label: string
  detail: string
  level: RiskLevel
}

export interface SafetyCheck {
  label: string
  status: "clear" | "caution" | "unknown"
  detail: string
}

export interface TimelineStep {
  at: string
  task: string
}

export interface TriageResult {
  id: string
  input: string
  createdAt: Date
  name: string
  age?: number
  vitals: Vitals
  symptoms: string[]
  allergies: string[]
  noKnownAllergies: boolean
  pregnant: boolean
  pregnancyWeeks?: number
  risk: RiskLevel
  findings: Finding[]
  safety: SafetyCheck[]
  actions: string[]
  timeline: TimelineStep[]
  reasoning: string[]
  headline: string
  history?: { at: Date; vitals: Vitals; risk: RiskLevel }[]
  done?: number[]
}

const STOP_WORDS = new Set([
  "fever", "temp", "temperature", "pulse", "hr", "bp", "spo2", "sat", "sats", "o2", "rr",
  "resp", "patient", "pt", "the", "and", "with", "is", "has", "pregnant", "allergic",
  "allergy", "allergies", "nkda", "bed", "room", "mr", "mrs", "ms", "chest", "pain",
  "shortness", "breath", "confused", "confusion", "no", "yo", "years", "old", "female",
  "male", "woman", "man", "complains", "of", "c/o", "weeks",
])

const SYMPTOMS: { pattern: RegExp; label: string; severe: boolean }[] = [
  { pattern: /chest pain/i, label: "Chest pain", severe: true },
  { pattern: /short(ness)? of breath|\bsob\b|difficulty breathing/i, label: "Shortness of breath", severe: true },
  { pattern: /confus|disorient|altered/i, label: "Altered mental status", severe: true },
  { pattern: /bleed/i, label: "Bleeding", severe: true },
  { pattern: /seiz/i, label: "Seizure", severe: true },
  { pattern: /headache/i, label: "Headache", severe: false },
  { pattern: /vomit|nause/i, label: "Nausea / vomiting", severe: false },
  { pattern: /cough/i, label: "Cough", severe: false },
  { pattern: /rash/i, label: "Rash", severe: false },
  { pattern: /dizz/i, label: "Dizziness", severe: false },
  { pattern: /abdominal pain|stomach pain|belly pain/i, label: "Abdominal pain", severe: false },
]

function num(text: string, re: RegExp): number | undefined {
  const m = text.match(re)
  return m ? parseFloat(m[1]) : undefined
}

function parseName(text: string): string {
  const explicit = text.match(/(?:name|patient|pt)[:\s]+([A-Z][a-z]+(?:\s[A-Z][a-z]+)?)/)
  if (explicit) return explicit[1]
  const words = text.replace(/[,.;:]/g, " ").split(/\s+/).filter(Boolean)
  for (const w of words) {
    if (/^[A-Za-z][a-z'-]+$/.test(w) && !STOP_WORDS.has(w.toLowerCase())) {
      if (/^[A-Z]/.test(w) || w === words[0]) return w.charAt(0).toUpperCase() + w.slice(1)
    }
  }
  return "Unnamed patient"
}

export function parseObservation(text: string): Pick<
  TriageResult,
  "name" | "age" | "vitals" | "symptoms" | "allergies" | "noKnownAllergies" | "pregnant" | "pregnancyWeeks"
> {
  const t = text.toLowerCase()
  let temp = num(t, /\b(?:fever|temp(?:erature)?|t)\s*[:=]?\s*(\d{2,3}(?:\.\d)?)/)
  if (temp !== undefined && temp < 45) temp = Math.round((temp * 9) / 5 * 10 + 320) / 10
  const bp = t.match(/(?:bp\s*[:=]?\s*)?(\d{2,3})\s*\/\s*(\d{2,3})/)
  const allergies: string[] = []
  const allergyMatch = t.match(/allerg(?:ic|y|ies)\s*(?:to)?\s*[:=]?\s*([a-z ,/-]+?)(?:[.;]|$|\s(?:and\s)?(?:pulse|bp|temp|fever|spo2|rr|pregnant))/)
  if (allergyMatch) {
    allergyMatch[1].split(/,|\/|\band\b/).map((s) => s.trim()).filter(Boolean).forEach((a) => allergies.push(a))
  }
  const weeks = num(t, /(\d{1,2})\s*(?:wks?|weeks?)\s*pregnan/)
  return {
    name: parseName(text),
    age: num(t, /(\d{1,3})\s*(?:yo|y\/o|y\.o\.|years? old|yrs?)\b/),
    vitals: {
      tempF: temp,
      pulse: num(t, /(?:pulse|hr|heart rate)\s*[:=]?\s*(\d{2,3})/) ?? num(t, /(\d{2,3})\s*bpm/),
      systolic: bp ? parseInt(bp[1]) : undefined,
      diastolic: bp ? parseInt(bp[2]) : undefined,
      spo2: num(t, /(?:spo2|sats?|o2)\s*[:=]?\s*(\d{2,3})/),
      resp: num(t, /(?:rr|resp(?:irations?)?|respiratory rate)\s*[:=]?\s*(\d{1,2})/),
    },
    symptoms: SYMPTOMS.filter((s) => s.pattern.test(text)).map((s) => s.label),
    allergies,
    noKnownAllergies: /\bnkda\b|no known allerg|no allerg/.test(t),
    pregnant: /pregnan/.test(t) && !/not pregnant|non-?pregnant/.test(t),
    pregnancyWeeks: weeks,
  }
}

const rank: Record<RiskLevel, number> = { stable: 0, elevated: 1, high: 2 }

export function triage(input: string): TriageResult {
  const p = parseObservation(input)
  const v = p.vitals
  const findings: Finding[] = []
  const reasoning: string[] = []

  if (v.tempF !== undefined) {
    if (v.tempF > 102) findings.push({ label: "High fever", detail: `${v.tempF}°F exceeds the 102°F threshold`, level: "high" })
    else if (v.tempF > 100) findings.push({ label: "Fever", detail: `${v.tempF}°F exceeds the 100°F threshold`, level: "elevated" })
    else if (v.tempF < 95) findings.push({ label: "Hypothermia", detail: `${v.tempF}°F is below 95°F`, level: "high" })
  }
  if (v.pulse !== undefined) {
    if (v.pulse > 120 || v.pulse < 40) findings.push({ label: v.pulse < 40 ? "Severe bradycardia" : "Marked tachycardia", detail: `Pulse ${v.pulse} bpm`, level: "high" })
    else if (v.pulse > 100) findings.push({ label: "Tachycardia", detail: `Pulse ${v.pulse} bpm is above 100`, level: "elevated" })
    else if (v.pulse < 50) findings.push({ label: "Bradycardia", detail: `Pulse ${v.pulse} bpm is below 50`, level: "elevated" })
  }
  if (v.systolic !== undefined) {
    if (v.systolic < 90) findings.push({ label: "Hypotension", detail: `Systolic ${v.systolic} mmHg is below 90`, level: "high" })
    else if (v.systolic >= 180) findings.push({ label: "Hypertensive crisis range", detail: `Systolic ${v.systolic} mmHg`, level: "high" })
    else if (v.systolic < 100 || v.systolic >= 160) findings.push({ label: "Blood pressure out of range", detail: `${v.systolic}/${v.diastolic} mmHg`, level: "elevated" })
  }
  if (v.spo2 !== undefined) {
    if (v.spo2 < 92) findings.push({ label: "Hypoxia", detail: `SpO₂ ${v.spo2}% is below 92%`, level: "high" })
    else if (v.spo2 < 95) findings.push({ label: "Low oxygen saturation", detail: `SpO₂ ${v.spo2}%`, level: "elevated" })
  }
  if (v.resp !== undefined) {
    if (v.resp >= 25 || v.resp < 8) findings.push({ label: "Respiratory distress", detail: `RR ${v.resp}/min`, level: "high" })
    else if (v.resp > 20 || v.resp < 12) findings.push({ label: "Abnormal respiratory rate", detail: `RR ${v.resp}/min`, level: "elevated" })
  }
  SYMPTOMS.filter((s) => s.pattern.test(input)).forEach((s) =>
    findings.push({ label: s.label, detail: s.severe ? "Red-flag symptom reported" : "Reported symptom", level: s.severe ? "high" : "stable" }),
  )

  const risk: RiskLevel = findings.reduce<RiskLevel>((acc, f) => (rank[f.level] > rank[acc] ? f.level : acc), "stable")
  const vitalCount = Object.values(v).filter((x) => x !== undefined).length

  reasoning.push(
    `Identified ${p.name}${p.age ? `, ${p.age} years old` : ""}, with ${vitalCount} vital sign${vitalCount === 1 ? "" : "s"} extracted from the note.`,
  )
  reasoning.push(
    findings.length
      ? `Compared each value against WHO-aligned thresholds: ${findings.map((f) => f.label.toLowerCase()).join(", ")}.`
      : "Every extracted value sits inside normal adult ranges.",
  )

  // Safety
  const allergyText = p.allergies.join(" ")
  const acetaAllergy = /acetaminophen|paracetamol|tylenol/.test(allergyText)
  const nsaidAllergy = /ibuprofen|nsaid|aspirin|advil/.test(allergyText)
  const safety: SafetyCheck[] = [
    p.allergies.length
      ? { label: "Allergies", status: "caution", detail: `Documented: ${p.allergies.join(", ")}` }
      : p.noKnownAllergies
        ? { label: "Allergies", status: "clear", detail: "No known drug allergies" }
        : { label: "Allergies", status: "unknown", detail: "Not mentioned — confirm before any medication" },
    p.pregnant
      ? { label: "Pregnancy", status: "caution", detail: p.pregnancyWeeks ? `${p.pregnancyWeeks} weeks pregnant — avoid NSAIDs` : "Pregnant — avoid NSAIDs" }
      : { label: "Pregnancy", status: /\b(male|man|mr)\b/i.test(input) ? "clear" : "unknown", detail: /\b(male|man|mr)\b/i.test(input) ? "Not applicable" : "Status not stated — confirm if relevant" },
    {
      label: "Vitals completeness",
      status: vitalCount >= 4 ? "clear" : vitalCount >= 2 ? "caution" : "unknown",
      detail: vitalCount >= 4 ? "Full enough picture to act on" : "Capture missing vitals: " + missingVitals(v).join(", "),
    },
  ]
  reasoning.push(
    `Safety screen: ${safety.filter((s) => s.status !== "clear").map((s) => s.label.toLowerCase()).join(" and ") || "nothing"} needs attention before acting.`,
  )

  // Actions
  const actions: string[] = []
  const hasFever = v.tempF !== undefined && v.tempF > 100
  if (hasFever) {
    if (!acetaAllergy) actions.push(v.tempF! > 102 ? "Give acetaminophen 1 g PO per standing order" : "Consider acetaminophen 650 mg–1 g PO per order")
    else if (!nsaidAllergy && !p.pregnant) actions.push("Acetaminophen allergy — consider ibuprofen 400 mg PO per order")
    else actions.push("Antipyretics contraindicated — start cooling measures, escalate to MD")
    if (v.tempF! > 102) actions.push("Draw blood cultures before antibiotics if sepsis suspected")
  }
  if (v.spo2 !== undefined && v.spo2 < 95) actions.push("Apply supplemental oxygen, titrate to SpO₂ 94–98%")
  if (v.systolic !== undefined && v.systolic < 90) actions.push("Establish IV access, prepare fluid bolus per protocol")
  if (v.pulse !== undefined && v.pulse > 120) actions.push("Obtain 12-lead ECG and attach cardiac monitor")
  if (p.symptoms.includes("Chest pain")) actions.push("12-lead ECG within 10 minutes, keep patient at rest")
  if (p.symptoms.includes("Altered mental status")) actions.push("Check blood glucose and perform neuro assessment")
  if (risk === "high") actions.push("Notify MD / rapid response now")
  else if (risk === "elevated") actions.push("Inform charge nurse and MD on next round")
  if (missingVitals(v).length) actions.push(`Complete vitals: ${missingVitals(v).join(", ")}`)
  if (risk === "stable" && actions.length === 0) actions.push("Continue routine care and comfort measures")
  const recheck = risk === "high" ? 30 : risk === "elevated" ? 60 : 240
  actions.push(`Recheck vitals in ${recheck >= 60 ? `${recheck / 60} h` : `${recheck} min`}`)

  const timeline: TimelineStep[] =
    risk === "high"
      ? [
          { at: "Now", task: actions[0] ?? "Bedside assessment" },
          { at: "+5 min", task: "Notify MD, document escalation" },
          { at: "+15 min", task: "Reassess airway, breathing, circulation" },
          { at: "+30 min", task: "Full set of vitals, compare to baseline" },
        ]
      : risk === "elevated"
        ? [
            { at: "Now", task: actions[0] ?? "Bedside assessment" },
            { at: "+15 min", task: "Inform charge nurse" },
            { at: "+60 min", task: "Recheck vitals and response to treatment" },
            { at: "+4 h", task: "Routine reassessment if improving" },
          ]
        : [
            { at: "Now", task: "Document observations" },
            { at: "+4 h", task: "Routine vitals" },
            { at: "End of shift", task: "Handover summary" },
          ]

  reasoning.push(
    `Classified as ${risk === "high" ? "HIGH RISK" : risk === "elevated" ? "ELEVATED RISK" : "STABLE"} because the most serious finding is ${findings.find((f) => f.level === risk)?.label.toLowerCase() ?? "within normal limits"}; recheck interval set to ${recheck} minutes.`,
  )

  const top = findings.find((f) => f.level === risk)
  const headline =
    risk === "stable" ? `${p.name} is stable` : `${p.name} — ${top?.label.toLowerCase() ?? "needs review"}`

  return {
    id: Math.random().toString(36).slice(2, 9),
    input,
    createdAt: new Date(),
    ...p,
    risk,
    findings,
    safety,
    actions,
    timeline,
    reasoning,
    headline,
  }
}

function missingVitals(v: Vitals): string[] {
  const m: string[] = []
  if (v.tempF === undefined) m.push("temperature")
  if (v.pulse === undefined) m.push("pulse")
  if (v.systolic === undefined) m.push("BP")
  if (v.spo2 === undefined) m.push("SpO₂")
  if (v.resp === undefined) m.push("RR")
  return m
}

export const riskOrder = rank
