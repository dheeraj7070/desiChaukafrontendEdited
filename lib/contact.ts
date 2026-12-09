// Single source of truth for contact details.
// Replace the placeholders, then reuse in footer (lib/footerLinks.ts) and policy pages.
export const CONTACT = {
  whatsapp: "+917011758450", // country code + number, no "+" or spaces
  phoneDisplay: "+91 70117 58450",
  phoneHref: "tel:+917011758450",
  email: "Desi.chauka26@gmail.com",
  address: ["Desi Chauka", "Your street / locality", "Delhi, India 800001"],
  hours: "Mon – Sat, 10 am to 7 pm",
  fssai: "FSSAI Lic. No. XXXXXXXXXXXXXX",
} as const;

export const whatsappLink = (text = "Namaste! Mujhe ek sawaal poochna tha.") =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const TOPICS = [
  { value: "order", label: "Mere order ke baare mein" },
  { value: "replacement", label: "Replacement / refund" },
  { value: "bulk", label: "Bulk ya gifting order" },
  { value: "product", label: "Product ke baare mein sawaal" },
  { value: "other", label: "Kuch aur" },
] as const;
