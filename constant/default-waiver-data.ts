import { WaiverData } from "../types/editor";

export const defaultWaiverData: WaiverData = {
  title: "Liability Waiver and Release Form",
  description: "Please read carefully and sign below to acknowledge your understanding and acceptance of the terms.",
  companyName: "Your Company Name",
  sections: [
    {
      id: "participant-info",
      title: "Participant Information",
      fields: [
        { id: "first-name", type: "text", label: "First Name", placeholder: "Enter your first name", required: true, width: "full" },
        { id: "last-name", type: "text", label: "Last Name", placeholder: "Enter your last name", required: true, width: "full" },
        { id: "email", type: "email", label: "Email Address", placeholder: "Enter your email", required: true, width: "full" },
        { id: "phone", type: "phone", label: "Phone Number", placeholder: "Enter your phone number", required: false, width: "full" },
        { id: "date-of-birth", type: "date", label: "Date of Birth", required: true, width: "full" },
      ],
    },
    {
      id: "signature-section",
      title: "Agreement & Signature",
      content: "By signing below, I certify that I have read this waiver in its entirety, understand its terms, and agree to be bound by its conditions.",
      fields: [
        { id: "agree-terms", type: "checkbox", label: "I agree to all terms and conditions stated in this waiver", required: true, width: "full" },
        { id: "signature", type: "signature", label: "Signature", required: true, width: "full" },
      ],
    },
  ],
};