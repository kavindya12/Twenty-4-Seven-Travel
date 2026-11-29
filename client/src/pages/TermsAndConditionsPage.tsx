import { Link } from "react-router-dom"
import { LegalContactBlock, LegalList, LegalSection } from "../components/legal/LegalSection"
import { LegalLayout } from "../components/legal/LegalLayout"
import { legalMeta } from "../lib/legalMeta"

export function TermsAndConditionsPage() {
  return (
    <LegalLayout
      currentPath="/terms-and-conditions"
      title="Terms & Conditions"
      description="Contractual terms for use of our website and for travel arrangement services provided by Twenty 4 Seven Travel."
    >
      <LegalSection id="role" index={1} title="Nature of our services">
        <p>
          {legalMeta.businessName} designs and arranges tailor-made travel, including holidays, honeymoons, and short breaks.
          Flights, accommodation, transport, tours, and activities are supplied by independent third parties. We act as agent
          or arranger on your behalf. Each supplier&apos;s conditions apply in addition to these Terms.
        </p>
      </LegalSection>

      <LegalSection id="quotes" index={2} title="Quotations">
        <p>
          Quotations are based on availability and prevailing rates at the time of issue and remain valid for{" "}
          {legalMeta.quoteValidityDays} days unless stated otherwise. Fares and taxes may change until written confirmation is
          issued.
        </p>
      </LegalSection>

      <LegalSection id="booking" index={3} title="Formation of contract">
        <p>
          A binding contract arises when we receive your deposit (or full payment where applicable) and issue written
          confirmation. Payment schedules are set out in our{" "}
          <Link to="/refund-policy" className="font-medium text-accent hover:text-accent-dark">
            Refund &amp; Cancellation Policy
          </Link>
          . We may cancel a booking for non-payment.
        </p>
      </LegalSection>

      <LegalSection id="documents" index={4} title="Traveller information">
        <p>
          You must provide accurate booking information, including names exactly as they appear on travel documents. You are
          solely responsible for valid passports, entry requirements, and any documentation demanded by carriers or
          destinations. {legalMeta.businessName} does not arrange visa services. We are not liable for refusal of carriage or
          entry, or for costs arising from incomplete or incorrect traveller information.
        </p>
      </LegalSection>

      <LegalSection id="cancel" index={5} title="Changes and cancellations">
        <p>
          Amendments and cancellations are governed by our{" "}
          <Link to="/refund-policy" className="font-medium text-accent hover:text-accent-dark">
            Refund &amp; Cancellation Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="itineraries" index={6} title="Delivery of services">
        <p>
          We use reasonable endeavours to deliver the confirmed itinerary. Suppliers may alter schedules for operational,
          safety, or regulatory reasons. Where changes occur, we will assist in securing reasonable alternatives but are not
          responsible for matters outside our direct control.
        </p>
      </LegalSection>

      <LegalSection id="conduct" index={7} title="Client conduct">
        <p>
          You must comply with applicable laws and supplier rules. Services may be refused or terminated without refund if
          conduct endangers persons, property, or the enjoyment of other travellers. You remain responsible for personal
          belongings and for damage caused by you or members of your party.
        </p>
      </LegalSection>

      <LegalSection id="health" index={8} title="Health and special requirements">
        <p>
          Inform us at the time of booking of any medical conditions, disabilities, or dietary requirements material to your
          trip. Participation in certain activities may involve inherent risk. You are advised to review official travel
          guidance for your destinations.
        </p>
      </LegalSection>

      <LegalSection id="liability" index={9} title="Limitation of liability">
        <p>
          To the maximum extent permitted by law, we are not liable for loss, injury, damage, delay, or death arising from
          the acts or omissions of suppliers or other third parties, nor for indirect or consequential loss. Where liability
          cannot be excluded and is established against us, it is limited to the amount paid to us for the affected
          component of your booking. Nothing in these Terms limits liability that cannot lawfully be limited.
        </p>
      </LegalSection>

      <LegalSection id="force-majeure" index={10} title="Force majeure">
        <p>Neither party shall be liable for delay or failure caused by events beyond reasonable control, including:</p>
        <LegalList
          items={[
            "Natural disaster, extreme weather, or environmental hazard",
            "War, terrorism, civil disorder, or industrial action",
            "Epidemic or pandemic, governmental restriction, or border closure",
            "Failure of transport infrastructure, airspace restriction, or major system outage",
          ]}
        />
      </LegalSection>

      <LegalSection id="complaints" index={11} title="Complaints">
        <p>
          Issues arising during travel should be reported immediately to the relevant supplier and to us so that remedial
          action may be taken. Formal complaints not resolved on tour must be submitted in writing within{" "}
          {legalMeta.complaintWindowDays} days of return. We aim to respond within {legalMeta.complaintResponseDays} business
          days of receipt.
        </p>
      </LegalSection>

      <LegalSection id="ip" index={12} title="Intellectual property">
        <p>
          Website content, branding, and materials are owned by {legalMeta.businessName} or its licensors and may not be
          reproduced or exploited without prior written consent.
        </p>
      </LegalSection>

      <LegalSection id="website" index={13} title="Website use">
        <p>
          You agree not to misuse the website, interfere with its operation, or submit unlawful or misleading content. We do
          not warrant uninterrupted access. Published information is indicative and subject to change.
        </p>
      </LegalSection>

      <LegalSection id="privacy" index={14} title="Data protection">
        <p>
          Personal data is processed in accordance with our{" "}
          <Link to="/privacy-policy" className="font-medium text-accent hover:text-accent-dark">
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection id="law" index={15} title="Governing law and jurisdiction">
        <p>
          These Terms are governed by the laws of {legalMeta.governingLaw}. The parties submit to the exclusive jurisdiction
          of {legalMeta.jurisdiction}, without prejudice to mandatory consumer protections available in your place of
          residence.
        </p>
      </LegalSection>

      <LegalSection id="updates" index={16} title="Variation">
        <p>
          We may update these Terms periodically. The version in force at the date of your booking confirmation applies to
          that booking.
        </p>
      </LegalSection>

      <LegalSection id="contact" index={17} title="Contact">
        <LegalContactBlock />
      </LegalSection>
    </LegalLayout>
  )
}