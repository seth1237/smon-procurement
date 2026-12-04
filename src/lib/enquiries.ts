export const enquiryTypes = {
  quote: {
    label: "Request a quote",
    subject: "Quote request",
    button: "Request a quote",
    message: "What you need",
  },
  outsource: {
    label: "Outsource buying",
    subject: "Outsourced procurement",
    button: "Send your requirement",
    message: "What should we handle?",
  },
  supplier: {
    label: "Become a supplier",
    subject: "Supplier application",
    button: "Register interest",
    message: "What do you supply?",
  },
} as const;

export type EnquiryType = keyof typeof enquiryTypes;

export function isEnquiryType(value: string): value is EnquiryType {
  return value in enquiryTypes;
}
