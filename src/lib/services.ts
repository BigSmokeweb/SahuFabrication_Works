export const categories = [
  {
    slug: "rolling-shutters",
    title: "Rolling Shutters",
    short: "Security that rolls into place.",
    description:
      "Practical shutter solutions for shops, garages, warehouses and everyday commercial spaces. Explore manual and motorised options to suit your opening and how you use it.",
    image: "/images/services/rolling-shutters.webp",
    imageAlt: "Closed grey metal rolling shutter at a building entrance",
    icon: "shutter",
    products: [
      "Gear rolling shutters",
      "Motorised rolling shutters",
      "Polycarbonate rolling shutters",
      "Steel rolling shutters",
      "Aluminium rolling shutters",
      "Powder-coated rolling shutters",
      "Perforated rolling shutters",
      "Motorised aluminium rolling shutters",
      "Manual self-handling rolling shutters",
      "Machine-operated rolling shutters",
    ],
    features: [
      "Manual and motorised options",
      "A choice of shutter materials and finishes",
      "Planned around opening size and daily use",
    ],
    applications: ["Shopfronts", "Garages", "Warehouses"],
  },
  {
    slug: "gates-and-doors",
    title: "Gates & Safety Doors",
    short: "A stronger welcome, made for you.",
    description:
      "Fabricated entrance gates and safety doors designed around your property. Discuss the layout, access needs and finish for a practical, considered entrance.",
    image: "/images/services/gates-and-doors.webp",
    imageAlt: "Decorative metal sliding gate with an electric opener",
    icon: "gate",
    products: [
      "Safety doors",
      "Motorised sliding gates",
      "Manual sliding gates",
      "Fabricated gates",
      "MS gates",
      "MS grilles",
    ],
    features: [
      "Sliding and fabricated gate options",
      "Designs for residential and commercial entrances",
      "Finish and operating method discussed before fabrication",
    ],
    applications: ["Homes", "Housing societies", "Commercial entrances"],
  },
  {
    slug: "aluminium-work",
    title: "Aluminium Fabrication",
    short: "Clean lines. Everyday function.",
    description:
      "Aluminium sliding windows and fabrication for homes, offices and commercial spaces. Choose a layout that makes sense for your space and ventilation needs.",
    image: "/images/services/aluminium-work.webp",
    imageAlt: "An aluminium window-frame sample showing glazing and frame sections",
    icon: "window",
    products: [
      "Aluminium sliding windows",
      "Aluminium fabrication",
      "Aluminium window installation",
    ],
    features: [
      "Sliding window configurations",
      "Site-specific measurements",
      "Fabrication and installation requirements reviewed together",
    ],
    applications: ["Homes", "Offices", "Retail spaces"],
  },
  {
    slug: "sheds-and-awnings",
    title: "Sheds & Awnings",
    short: "Make more of your outdoor space.",
    description:
      "Car parking sheds and awnings planned around the available area, access and everyday use. Dimensions, supports and materials are discussed for each site.",
    image: "/images/services/sheds-and-awnings.webp",
    imageAlt: "Metal-framed carport and storage shelter beside a house",
    icon: "shed",
    products: ["Car parking sheds", "Awnings"],
    features: [
      "Parking and outdoor cover options",
      "Site-specific layouts",
      "Materials and supports subject to site assessment",
    ],
    applications: ["Parking areas", "Building entrances", "Outdoor work areas"],
  },
  {
    slug: "general-fabrication",
    title: "General Fabrication",
    short: "Your requirement. Our craft.",
    description:
      "General and construction-related metal fabrication for practical building needs. Share your drawing, measurements or idea to discuss a suitable way forward.",
    image: "/images/services/general-fabrication.webp",
    imageAlt: "A welder joining metal sections in a workshop",
    icon: "fabrication",
    products: ["General fabrication", "Construction-related fabrication"],
    features: [
      "Fabrication to discussed requirements",
      "Residential and commercial work",
      "Material and finish selection for the intended use",
    ],
    applications: ["Buildings", "Commercial premises", "Custom metalwork"],
  },
  {
    slug: "site-safety-fittings",
    title: "Site Safety & Traffic Fittings",
    short: "Clearer routes. Better organised spaces.",
    description:
      "Speed breaker fitting, expandable barriers, plastic road barricades and flexible traffic delineator posts for parking areas, premises and construction sites. Product selection, positioning and fixing depend on the approved site layout and the intended use.",
    image: "/images/services/site-safety-fittings.webp",
    imageAlt: "Orange traffic cones beside a portable road safety barrier",
    icon: "fabrication",
    products: [
      "Speed breaker fitting",
      "Plastic foldable expandable barriers",
      "Plastic road barricades",
      "Flexible traffic delineator posts",
    ],
    features: [
      "Layouts discussed for pedestrian and vehicle movement",
      "Temporary barriers and fixed fittings selected for the site",
      "Surface, access and fixing requirements reviewed before work",
    ],
    applications: ["Parking areas", "Private premises", "Construction sites"],
  },
  {
    slug: "pvc-fittings",
    title: "PVC Fittings",
    short: "The details that bring it together.",
    description:
      "PVC divider and corner fittings for finishing and joining requirements. Discuss the profile, dimensions and intended application before ordering.",
    image: "/images/products/pvc-fittings.webp",
    imageAlt: "PVC divider and corner profile illustration",
    icon: "pvc",
    products: ["PVC divider fittings", "PVC corner fittings"],
    features: [
      "Divider and corner profiles",
      "Dimensions checked for compatibility",
      "Selection based on intended application",
    ],
    applications: ["Partitions", "Panel junctions", "Interior finishing"],
  },
] as const;
export const services = categories.flatMap((c) =>
  c.products.map((title) => ({
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    category: c,
  })),
);
export function findService(slug: string) {
  return services.find((s) => s.slug === slug);
}
