/**
 * Business facts used across the site.
 * The phone numbers were read from the shop signboard photo and are NOT yet confirmed by the customer.
 */
export const site = {
  name: "Goodwill Motor Corporation",
  tagline: "We serve differently",
  address: ["40/3288, PJ Antony Road", "Palarivattom, Cochin 682025"],
  phones: [
    { label: "+91 484 7965816", tel: "+914847965816" },
    { label: "+91 96457 65816", tel: "+919645765816" },
  ],
  whatsapp: "919645765816",
  email: "goodwillmotorcorporation@gmail.com",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Goodwill+Motor+Corporation+PJ+Antony+Road+Palarivattom+Cochin",
  preview: "Design preview. Products, part numbers and artwork are samples.",
} as const;
