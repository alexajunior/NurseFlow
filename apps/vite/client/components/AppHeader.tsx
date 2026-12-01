import { Clock } from "lucide-react"
import { LogoMark } from "./LogoMark"
import "./shine.css"

interface Props {
  counts: { high: number; elevated: number; stable: number }
}

export function AppHeader({ counts }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-background/15 bg-gradient-to-r from-accent-foreground/95 via-primary/95 to-primary/85 text-background shadow-sm backdrop-blur-xl backdrop-saturate-150" data-oid="f9d4a674a5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-[1840px] flex-wrap items-center justify-between gap-x-ds-lg gap-y-ds-sm px-ds-md py-ds-sm md:px-ds-xl md:py-ds-md" data-oid="b4ed9fd13c">
        <div className="flex items-center gap-ds-sm" data-oid="9010ad04e0">
          <LogoMark />
          <div data-oid="63ee55585a">
            <p className="font-heading text-[1.25rem] font-semibold leading-none tracking-[-0.02em] nf-shine bg-gradient-to-r from-ring via-background to-ring bg-clip-text text-transparent" data-oid="29cc5e3f55">Nurse<span className="font-bold" data-oid="3d5b68a5d8">Flow</span></p>
            <p className="mt-ds-xs hidden text-caption font-medium text-background/75 sm:block" data-oid="a20b3dc1c7">Quick Check for busy nurses</p>
          </div>
        </div>
        <div className="flex items-center gap-ds-lg" data-oid="7d112d9099">
          <ul className="flex items-center gap-ds-xs sm:gap-ds-sm" data-oid="d267b3e54a">
            <li className="flex items-center gap-ds-xs rounded-full bg-background/15 px-ds-sm py-ds-xs text-caption font-semibold text-background sm:px-ds-md sm:text-label" data-oid="fa857e0118" data-oid-text-editable="false" data-oid-text-source="element:span|expression:dc32ff05543e|text">
              <span className="h-2 w-2 rounded-full bg-destructive shadow-[0_0_8px_var(--destructive)]" data-oid="d143dddb4b" />
              {counts.high} high risk
            </li>
            <li className="flex items-center gap-ds-xs rounded-full bg-background/15 px-ds-sm py-ds-xs text-caption font-semibold text-background sm:px-ds-md sm:text-label" data-oid="eb160fef43" data-oid-text-editable="false" data-oid-text-source="element:span|expression:a1b28905938e|text">
              <span className="h-2 w-2 rounded-full bg-warning" data-oid="3e757d31e6" />
              {counts.elevated} elevated
            </li>
            <li className="flex items-center gap-ds-xs rounded-full bg-background/15 px-ds-sm py-ds-xs text-caption font-semibold text-background sm:px-ds-md sm:text-label" data-oid="215b366a7e" data-oid-text-editable="false" data-oid-text-source="element:span|expression:4005f56d4ecd|text">
              <span className="h-2 w-2 rounded-full bg-success" data-oid="b41f35abe4" />
              {counts.stable} stable
            </li>
          </ul>
          <p className="hidden lg:flex items-center gap-ds-xs text-label text-background/75" data-oid="7d59d77c4e">
            <Clock className="h-4 w-4" data-oid="cf94ccd373" />
            Night shift · Ward 4B
          </p>
        </div>
      </div>
    </header>
  )
}
