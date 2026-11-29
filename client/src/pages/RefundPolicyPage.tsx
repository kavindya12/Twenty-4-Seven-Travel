import { Link } from "react-router-dom"
import { LegalContactBlock, LegalList, LegalNotice, LegalSection } from "../components/legal/LegalSection"
import { LegalLayout } from "../components/legal/LegalLayout"
import { legalMeta } from "../lib/legalMeta"

const cancellationRows = [
  { window: "60 days or more before departure", charge: "Loss of deposit" },
  { window: "30 to 59 days", charge: "30% of total trip cost" },
  { window: "15 to 29 days", charge: "50% of total trip cost" },
  { window: "7 to 14 days", charge: "75% of total trip cost" },
  { window: "Less than 7 days or no-show", charge: "100% of total trip cost" },
]

export function RefundPolicyPage() {
  return (
    <LegalLayout
      currentPath="/refund-policy"
      title="Refund & Cancellation Policy"
      description="Payment terms, cancellation charges, and refund procedures for tailor-made travel arranged by Twenty 4 Seven Travel."
    >
      <LegalSection id="intro" index={1} title="Scope">
        <p>
          This policy applies to tailor-made holidays, honeymoons, and short escapes arranged by {legalMeta.businessName}.
          It should be read together with our{" "}
          <Link to="/terms-and-conditions" className="font-medium text-accent hover:text-accent-dark">
            Terms &amp; Conditions
          </Link>
          . Supplier costs are often non-recoverable once a booking is confirmed.
        </p>
      </LegalSection>

      <LegalSection id="enquiries" index={2} title="Enquiries and quotations">
        <p>
          Enquiries and quotations are provided without charge and without obligation. A booking is confirmed only when we
          receive agreed payment and issue written confirmation.
        </p>
      </LegalSection>

      <LegalSection id="payment" index={3} title="Payment terms">
        <LegalList
          items={[
            `Deposit: ${legalMeta.depositPercent}% of the total trip cost is payable at the time of booking to secure services.`,
            `Balance: payable ${legalMeta.balanceDueDaysBeforeDeparture} days prior to departure unless otherwise stated in your confirmation.`,
            `Late bookings: reservations made within ${legalMeta.fullPaymentIfBookingWithinDays} days of departure require payment in full at booking.`,
          ]}
        />
      </LegalSection>

      <LegalSection id="cancel-you" index={4} title="Cancellation by the client">
        <p>
          Cancel by email: {legalMeta.email}. Cancellation date = when we confirm receipt. Table below = our package fees
          only (not airline/supplier rules).
        </p>
        <div className="overflow-x-auto rounded-xl border border-ink/12">
          <table className="w-full min-w-[22rem] text-left text-sm">
            <thead className="bg-ink text-cream">
              <tr>
                <th className="px-4 py-3.5 font-sans font-semibold">Notice period</th>
                <th className="px-4 py-3.5 font-sans font-semibold">Cancellation charge</th>
              </tr>
            </thead>
            <tbody className="bg-white text-mist">
              {cancellationRows.map((row) => (
                <tr key={row.window} className="border-t border-ink/10">
                  <td className="px-4 py-3.5">{row.window}</td>
                  <td className="px-4 py-3.5 font-medium text-ink">{row.charge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <LegalNotice title="Not guaranteed" variant="important">
          <p className="font-semibold leading-6 text-ink">
            Airline and supplier cancellation rules can change anytime and may cost more than this table. If their penalty
            is higher, you pay the higher amount. Your written confirmation and fare rules decide.
          </p>
        </LegalNotice>
      </LegalSection>

      <LegalSection id="non-refundable" index={5} title="Supplier non-refundable components">
        <p>
          Flights, promo rates, peak dates, and prepaid tickets are often non-refundable or carry extra penalties. We tell
          you at booking.
        </p>
      </LegalSection>

      <LegalSection id="changes" index={6} title="Amendments to bookings">
        <p>
          Changes to dates, names, or services are subject to availability and supplier conditions. Supplier charges and an
          administration fee of {legalMeta.changeAdminFee} may apply. Where an amendment cannot be accommodated, the request
          may be treated as a cancellation followed by a new booking.
        </p>
      </LegalSection>

      <LegalSection id="cancel-us" index={7} title="Cancellation or change by the Company">
        <p>
          If we or a supplier must cancel or materially alter confirmed services, we will notify you promptly and, where
          possible, offer a suitable alternative, credit, or refund of amounts held by us, less non-recoverable supplier
          costs. Where disruption arises from force majeure events (as defined in our Terms &amp; Conditions), recovery is
          limited to sums refunded by suppliers.
        </p>
      </LegalSection>

      <LegalSection id="unused" index={8} title="Unused services">
        <p>
          No refund is payable for services not used after travel has commenced, including late arrival, voluntary early
          departure, or missed connections, transfers, or activities.
        </p>
      </LegalSection>

      <LegalSection id="processing" index={9} title="Refund procedure">
        <p>
          Approved refunds will be remitted to the original payment method within {legalMeta.refundProcessingDays} business
          days of written approval. Bank charges, card fees, and exchange-rate differences are non-refundable. Settlement
          may depend on supplier processing times.
        </p>
      </LegalSection>

      <LegalSection id="contact" index={10} title="Cancellations and refund enquiries">
        <LegalContactBlock />
      </LegalSection>
    </LegalLayout>
  )
}