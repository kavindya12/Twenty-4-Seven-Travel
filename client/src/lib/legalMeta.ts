import { businessRegistration, contactLines, deskLocation, supportEmail } from "./contact"

export const legalMeta = {
  businessName: "Twenty 4 Seven Travel",
  website: "www.twenty4seventravel.com",
  email: supportEmail,
  address: deskLocation,
  registration: businessRegistration,
  lastUpdated: "30 November 2026",
  phones: contactLines,
  quoteValidityDays: 14,
  depositPercent: 30,
  balanceDueDaysBeforeDeparture: 45,
  fullPaymentIfBookingWithinDays: 45,
  refundProcessingDays: "14 to 21",
  complaintWindowDays: 14,
  complaintResponseDays: 21,
  changeAdminFee: "USD 50",
  governingLaw: "the Democratic Socialist Republic of Sri Lanka",
  jurisdiction: "the courts of Colombo, Sri Lanka",
} as const