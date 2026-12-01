import { Activity, Clock } from "lucide-react"

interface Props {
  counts: { high: number; elevated: number; stable: number }
}

export function AppHeader({ counts }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-card/70 backdrop-blur-xl backdrop-saturate-150" data-oid="f9d4a674a5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-[1840px] items-center justify-between gap-ds-lg px-ds-xl py-ds-md" data-oid="b4ed9fd13c">
        <div className="flex items-center gap-ds-sm" data-oid="9010ad04e0">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary shadow-sm text-primary-foreground" data-oid="611d5a3845">
            <Activity className="h-5 w-5" data-oid="f5a1bf7cf0" />
          </div>
          <div data-oid="63ee55585a">
            <p className="font-heading text-[1.25rem] font-semibold leading-none tracking-[-0.02em] text-foreground" data-oid="29cc5e3f55">NurseFlow</p>
            <p className="mt-ds-xs text-caption font-medium text-muted-foreground" data-oid="a20b3dc1c7">Quick Check for busy nurses</p>
          </div>
        </div>
        <div className="flex items-center gap-ds-lg" data-oid="7d112d9099">
          <ul className="flex items-center gap-ds-sm" data-oid="d267b3e54a">
            <li className="flex items-center gap-ds-xs rounded-full bg-destructive/10 px-ds-md py-ds-xs text-label font-semibold text-destructive" data-oid="fa857e0118" data-oid-text-editable="false" data-oid-text-source="element:span|expression:dc32ff05543e|text">
              <span className="h-2 w-2 rounded-full bg-destructive" data-oid="d143dddb4b" />
              {counts.high} high risk
            </li>
            <li className="flex items-center gap-ds-xs rounded-full bg-warning/40 px-ds-md py-ds-xs text-label font-semibold text-warning-foreground" data-oid="eb160fef43" data-oid-text-editable="false" data-oid-text-source="element:span|expression:a1b28905938e|text">
              <span className="h-2 w-2 rounded-full bg-warning-foreground" data-oid="3e757d31e6" />
              {counts.elevated} elevated
            </li>
            <li className="flex items-center gap-ds-xs rounded-full bg-success/10 px-ds-md py-ds-xs text-label font-semibold text-success" data-oid="215b366a7e" data-oid-text-editable="false" data-oid-text-source="element:span|expression:4005f56d4ecd|text">
              <span className="h-2 w-2 rounded-full bg-success" data-oid="b41f35abe4" />
              {counts.stable} stable
            </li>
          </ul>
          <p className="flex items-center gap-ds-xs text-label text-muted-foreground" data-oid="7d59d77c4e">
            <Clock className="h-4 w-4" data-oid="cf94ccd373" />
            Night shift · Ward 4B
          </p>
        </div>
      </div>
    </header>
  )
}
