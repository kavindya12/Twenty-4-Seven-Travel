export type ContactLine = {
  region: string
  display: string
  tel: string
  whatsapp: string
}

export const contactLines: ContactLine[] = [
  {
    region: "United Kingdom",
    display: "+44 7848 102798",
    tel: "+447848102798",
    whatsapp: "447848102798",
  },
]

export function whatsappUrl(digits: string) {
  return `https://wa.me/${digits}`
}

export const deskLocation = "Colombo, Sri Lanka"

/** Phone numbers shown on the website. */
export const publicContactLines = contactLines
export const supportEmail = "support@twenty4seventravel.com"
export const businessRegistration = "WP/COL/KW/2026/00308"

export const ukContact =
  contactLines.find((line) => line.region === "United Kingdom") ?? contactLines[contactLines.length - 1]
