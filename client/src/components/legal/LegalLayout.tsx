import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { PageHero } from "../PageHero"
import { legalMeta } from "../../lib/legalMeta"
import { evoqueImages } from "../../lib/evoqueAssets"

const legalLinks = [
  { to: "/privacy-policy", label: "Privacy" },
  { to: "/refund-policy", label: "Refunds" },
  { to: "/terms-and-conditions", label: "Terms" },
]

type LegalLayoutProps = {
  title: string
  description: string
  currentPath: string
  children: ReactNode
}

export function LegalLayout({ title, description, currentPath, children }: LegalLayoutProps) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        description={description}
        image={evoqueImages.hero}
        kenBurns={false}
      />

      <div className="bg-cream py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-5 lg:max-w-[46rem]">
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_8px_30px_rgba(18,22,25,0.06)]">
            <div className="border-b border-ink/8 bg-gradient-to-b from-cream/80 to-white px-4 py-4 sm:px-7 sm:py-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium tracking-wide text-mist uppercase">
                  Effective{" "}
                  <time dateTime="2026-11-30" className="text-ink normal-case tracking-normal">
                    {legalMeta.lastUpdated}
                  </time>
                </p>
                <a href={`mailto:${legalMeta.email}`} className="text-sm font-medium text-accent hover:text-accent-dark">
                  {legalMeta.email}
                </a>
              </div>

              <nav
                aria-label="Legal policies"
                className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-ink/10 bg-cream/50 p-1 sm:gap-1.5"
              >
                {legalLinks.map((link) => {
                  const active = link.to === currentPath
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`rounded-lg px-2 py-2.5 text-center text-xs font-semibold transition sm:px-3 sm:text-sm ${
                        active
                          ? "bg-white text-ink shadow-sm ring-1 ring-ink/8"
                          : "text-mist hover:bg-white/60 hover:text-ink"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="space-y-10 px-4 py-8 sm:px-7 sm:py-10">{children}</div>
          </div>
        </div>
      </div>
    </>
  )
}