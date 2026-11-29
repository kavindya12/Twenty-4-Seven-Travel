import type { ReactNode } from "react"
import { legalMeta } from "../../lib/legalMeta"

type LegalSectionProps = {
  id: string
  title: string
  index?: number
  children: ReactNode
}

export function LegalSection({ id, title, index, children }: LegalSectionProps) {
  return (
    <section id={id} className="scroll-mt-32">
      <div className="flex items-baseline gap-3">
        {index !== undefined ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-cream">
            {index}
          </span>
        ) : null}
        <h2 className="font-display text-xl text-ink sm:text-[1.35rem]">{title}</h2>
      </div>
      <div className="mt-4 space-y-4 border-l-2 border-accent/20 pl-4 text-[0.9375rem] leading-[1.75] text-mist sm:pl-5">
        {children}
      </div>
    </section>
  )
}

type LegalNoticeProps = {
  title: string
  children: ReactNode
  variant?: "default" | "important"
}

export function LegalNotice({ title, children, variant = "default" }: LegalNoticeProps) {
  const important = variant === "important"
  return (
    <aside
      className={`rounded-lg border-l-4 px-4 py-3.5 ${
        important ? "border-sand bg-sand/10" : "border-accent bg-accent/5"
      }`}
      role="note"
    >
      <p className="text-xs font-bold tracking-wider text-ink uppercase">{title}</p>
      <div className={`mt-2 text-sm leading-6 ${important ? "text-ink/90" : "text-mist"}`}>{children}</div>
    </aside>
  )
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 leading-7">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function LegalContactBlock() {
  return (
    <div className="rounded-xl border border-ink/10 bg-cream/40 p-5 text-sm leading-7 text-mist">
      <p className="font-display text-lg text-ink">{legalMeta.businessName}</p>
      <dl className="mt-3 grid gap-2">
        <div>
          <dt className="text-[0.6875rem] font-semibold tracking-wide text-ink/45 uppercase">Address</dt>
          <dd className="mt-0.5">{legalMeta.address}</dd>
        </div>
        <div>
          <dt className="text-[0.6875rem] font-semibold tracking-wide text-ink/45 uppercase">Registration</dt>
          <dd className="mt-0.5">{legalMeta.registration}</dd>
        </div>
        <div>
          <dt className="text-[0.6875rem] font-semibold tracking-wide text-ink/45 uppercase">Email</dt>
          <dd className="mt-0.5">
            <a href={`mailto:${legalMeta.email}`} className="font-medium text-accent hover:text-accent-dark">
              {legalMeta.email}
            </a>
          </dd>
        </div>
        {legalMeta.phones.map((line) => (
          <div key={line.tel}>
            <dt className="text-[0.6875rem] font-semibold tracking-wide text-ink/45 uppercase">{line.region}</dt>
            <dd className="mt-0.5">
              <a href={`tel:${line.tel}`} className="font-medium text-accent hover:text-accent-dark">
                {line.display}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}