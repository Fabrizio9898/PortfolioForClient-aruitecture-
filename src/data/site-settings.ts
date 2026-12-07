import type { SiteSettings } from "./payload/site-settings";

// Ajustes locales (copiados de lo que estaba cargado en Payload).
const whatsapp = "5491136830704";
const whatsappText =
  "Hola Federico, vi tu portfolio y me gustaría hablar de un proyecto.";

export async function getSiteSettings(): Promise<SiteSettings> {
  return {
    email: "nombre@email.com",
    whatsappUrl: `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}`,
    socials: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/davalosfedericodavid/?hl=en",
      },
    ],
  };
}
