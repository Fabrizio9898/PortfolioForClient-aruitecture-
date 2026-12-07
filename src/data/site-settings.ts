import type { SiteSettings } from "./payload/site-settings";

// Ajustes locales (copiados de lo que estaba cargado en Payload).
const whatsapp = "5491166625985";
const whatsappText =
  "Hola, vi el portfolio de Arista Arquitectura y me gustaría hablar de un proyecto.";

export async function getSiteSettings(): Promise<SiteSettings> {
  return {
    email: "nombre@email.com",
    whatsappUrl: `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}`,
    socials: [],
  };
}
