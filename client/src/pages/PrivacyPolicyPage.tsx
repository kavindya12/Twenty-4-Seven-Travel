import { LegalContactBlock, LegalList, LegalSection } from "../components/legal/LegalSection"
import { LegalLayout } from "../components/legal/LegalLayout"
import { legalMeta } from "../lib/legalMeta"

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      currentPath="/privacy-policy"
      title="Privacy Policy"
      description="How we collect, use, store, and protect personal data when you use our website and booking services."
    >
      <LegalSection id="intro" index={1} title="Introduction">
        <p>
          {legalMeta.businessName} (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is committed to protecting
          your privacy. This Privacy Policy describes how we process personal data obtained through {legalMeta.website} and
          in connection with tailor-made travel enquiries and bookings.
        </p>
      </LegalSection>

      <LegalSection id="collect" index={2} title="Data we collect">
        <p>We may collect the following categories of personal data:</p>
        <LegalList
          items={[
            "Identity and contact data: name, email address, telephone number, and correspondence address.",
            "Trip and booking data: travel dates, destinations, traveller names, ages, preferences, special requests, and information required to confirm services with suppliers.",
            "Payment data: billing details and transaction references required to process your booking (card data is handled by payment providers, not stored on our servers).",
            "Communications: records of emails, calls, and messages with our travel agents.",
          ]}
        />
      </LegalSection>

      <LegalSection id="use" index={3} title="Purposes of processing">
        <p>We use personal data to:</p>
        <LegalList
          items={[
            "Respond to enquiries and prepare quotations and itineraries.",
            "Confirm, administer, and amend bookings with airlines, accommodation, transport, and activity providers.",
            "Process payments and provide invoices and receipts.",
            "Send service-related notices, including itinerary updates and material changes.",
            "Maintain and improve our website and customer service.",
            "Send marketing communications where you have given consent, with the right to opt out at any time.",
            "Meet legal, regulatory, and accounting requirements.",
          ]}
        />
      </LegalSection>

      <LegalSection id="sharing" index={4} title="Disclosure of data">
        <p>We do not sell personal data. We may disclose data to:</p>
        <LegalList
          items={[
            "Travel suppliers engaged to deliver your trip (carriers, hotels, transfer operators, tour and activity providers).",
            "Payment processors and banks.",
          ]}
        />
        <p>
          Suppliers may be located outside your country of residence. Where transfers occur, we require appropriate
          safeguards consistent with applicable data protection standards.
        </p>
      </LegalSection>

      <LegalSection id="sensitive" index={5} title="Special categories of data">
        <p>
          Where you provide passport details or information relating to health, diet, or accessibility, we process that data
          only to arrange travel services and only share it with suppliers who require it to fulfil your booking.
        </p>
      </LegalSection>

      <LegalSection id="retention" index={6} title="Retention">
        <p>
          We retain personal data for as long as necessary to fulfil the purposes set out in this policy, including
          post-travel support, and for periods required by tax, accounting, or legal obligations. Data is thereafter deleted
          or anonymised where practicable.
        </p>
      </LegalSection>

      <LegalSection id="security" index={7} title="Security">
        <p>
          We implement appropriate technical and organisational measures designed to protect personal data against
          unauthorised access, alteration, or loss. No online transmission method is completely secure.
        </p>
      </LegalSection>

      <LegalSection id="rights" index={8} title="Your rights">
        <p>
          Depending on applicable law, you may have rights to access, rectify, erase, restrict, or object to processing, and
          to withdraw marketing consent. Requests may be submitted using the contact details below.
        </p>
      </LegalSection>

      <LegalSection id="children" index={9} title="Minors">
        <p>
          Our services are not directed at children. Information relating to minors travelling is collected from a parent or
          legal guardian for booking purposes only.
        </p>
      </LegalSection>

      <LegalSection id="links" index={10} title="Third-party websites">
        <p>
          Our website may contain links to third parties. We are not responsible for the privacy practices of those websites.
        </p>
      </LegalSection>

      <LegalSection id="changes" index={11} title="Amendments">
        <p>
          We may revise this Privacy Policy periodically. The current version will be published on this page with an updated
          effective date.
        </p>
      </LegalSection>

      <LegalSection id="contact" index={12} title="Contact">
        <LegalContactBlock />
      </LegalSection>
    </LegalLayout>
  )
}