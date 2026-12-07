export const site = {
  url: new URL(import.meta.env.PUBLIC_SITE_URL ?? "https://portfolioforarquitecture.vercel.app"),
  title: "Arista Arquitectura",
  description: "Estudio de arquitectura: proyectos residenciales, cívicos y de paisaje.",
  architect: {
    // Add verified identity and contact details here before launch.
    name: undefined as string | undefined,
    location: undefined as string | undefined,
    email: undefined as string | undefined,
  },
} as const;

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}
