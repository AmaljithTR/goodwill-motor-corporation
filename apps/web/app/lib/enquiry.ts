import { site } from "./site";

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const mailLink = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const telLink = (tel: string) => `tel:${tel}`;

export const productMessage = (name: string, partNumber: string) =>
  `Hello, I would like to enquire about ${name} (part number ${partNumber}). Is it available, and what is the price?`;

export const generalMessage = (what?: string) =>
  what ? `Hello, I am looking for: ${what}.` : "Hello, I am looking for a part.";
