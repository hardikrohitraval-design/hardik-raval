// Everything the masthead, footer and contact page print lives here.
export const site = {
  name: "The Hardik Times",
  tagline: "Small Steps, Big Dreams.",
  concept: "Ideas, Technology & Creativity",
  edition: "The Creative Edition",
  beats: ["Technology", "Robotics", "Electronics", "Design"],
  established: "Est. 2026",
  author: "Hardik Raval",
  quote: "Curiosity is the beginning of every great creation.",
  github: "https://hardikrohitraval-design.github.io/haedik-portfolio/",
  // Leave empty until a real address is provided. The contact form sends to this address.
  email: "",
  // Add { label: "Instagram", href: "https://..." } entries when provided.
  socials: [] as { label: string; href: string }[],
};

// The pages of the newspaper, in reading order.
export const pages = [
  { to: "/", label: "Front Page", folio: "A1" },
  { to: "/story", label: "The Main Story", folio: "A2" },
  { to: "/projects", label: "Inventions", folio: "B1" },
  { to: "/desk", label: "Technology Desk", folio: "C1" },
  { to: "/beyond", label: "Beyond", folio: "D1" },
  { to: "/letters", label: "Letters", folio: "E1" },
] as const;
