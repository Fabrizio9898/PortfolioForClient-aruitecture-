import type { Project } from "../types/project";

// Contenido local (copiado de lo que estaba cargado en Payload).
// El sitio ya no depende del CMS para compilar ni para mostrar imágenes.

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=85`;

const projects = [
  {
    id: "courtyard-house",
    slug: "courtyard-house",
    title: "Courtyard House",

    description:
      "Un estudio residencial compacto organizado alrededor de un patio central protegido.",

    content: [
      "Courtyard House está concebida como un estudio residencial compacto organizado alrededor de un patio central protegido",
      "El proyecto sitúa la luz natural y el espacio plantado en el centro del plan, creando una relación directa entre los espacios interiores y exteriores",
    ],

    year: 2026,
    location: "Buenos Aires, Argentina",
    status: "completed",

    client: "Privado",
    projectType: { title: "Residencial", slug: "residencial" },
    specialties: [],

    siteArea: "480 m²",
    builtArea: "210 m²",

    featured: true,

    coverImageId: "courtyard-01",

    images: [
      {
        id: "courtyard-01",
        src: unsplash("photo-1600566753190-17f0baa2a6c3"),
        alt: "exterior",
        width: 2000,
        height: 1333,
      },
    ],
  },

  {
    id: "pabellon-costero",
    slug: "pabellon-costero",
    title: "Pabellón Costero",

    description:
      "Un sistema arquitectónico liviano implantado sobre el borde costero.",

    content: [
      "Pabellón Costero explora un sistema arquitectónico liviano implantado sobre el borde costero.",
      "La estructura enmarca las vistas hacia el paisaje mientras genera sombra y espacios protegidos para el encuentro.",
    ],

    year: 2021,
    location: "Mar del Plata, Argentina",
    status: "completed",

    client: "Agencia",
    projectType: { title: "Civico", slug: "civico" },
    specialties: [
      { title: "Urbanismo", slug: "urbanismo" },
      { title: "Arquitectura Paisajísta", slug: "arquitectura-paisajista" },
    ],

    siteArea: "480 m²",

    featured: true,

    coverImageId: "pabellon-01",

    images: [
      {
        id: "pabellon-01",
        src: unsplash("photo-1497366811353-6870744d04b2"),
        alt: "Interior",
        width: 2000,
        height: 1335,
      },
      {
        id: "pabellon-02",
        src: unsplash("photo-1497366754035-f200968a6e72"),
        alt: "Interior",
        width: 2000,
        height: 1333,
      },
      {
        id: "pabellon-03",
        src: unsplash("photo-1600585154340-be6161a56a0c"),
        alt: "exterior",
        width: 2000,
        height: 1333,
      },
    ],
  },
] satisfies Project[];

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}
