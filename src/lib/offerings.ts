import osowisko from "@/assets/osowisko.jpeg";
// import mining from "@/assets/offering-mining.jpg";
import mining from "@/assets/mining_v2.png";
// import infrastructure from "@/assets/offering-infrastructure.jpg";
import oilgas from "@/assets/offering-oilgas.jpg";
import budynekMonitoring from "@/assets/budynek-monitoring.jpeg";
import infrastructure from "@/assets/infrastructure_v2.png";
import insurance from "@/assets/dark_city_mauricio-chavez.jpg";

export type Offering = {
  slug: string;
  to: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
};

export const offerings: Offering[] = [
  {
    slug: "infrastructure",
    to: "/solutions/infrastructure",
    number: "01",
    title: "Infrastructure",
    tagline: "We measure roads, bridges, railways and dams during design and maintenance.",
    description:
      "We measure millimeter-scale displacement of highways, bridges, track beds, embankments, dams and pipelines throughout the asset's service life. The maps show which sections need attention before a failure.",
    image: infrastructure,
  },
  {
    slug: "mining",
    to: "/solutions/mining",
    number: "02",
    title: "Mining",
    tagline: "We measure ground, slope and tailings facility deformation and set alert thresholds.",
    description:
      "We monitor pit slopes, waste dumps, tailings dams and subsidence above underground workings. Alert thresholds are set for each asset.",
    image: mining,
  },
  {
    slug: "insurance",
    to: "/solutions/insurance",
    number: "03",
    title: "Insurance",
    tagline: "We provide independent ground-motion data for underwriting and claims.",
    description:
      "InSAR analysis covers whole portfolios and individual sites. It measures subsidence, landslides and building movement for underwriting, exposure review and claims verification.",
    image: insurance,
  },
  {
    slug: "oil-gas",
    to: "/solutions/oil-gas",
    number: "04",
    title: "Oil and gas",
    tagline: "We measure surface displacement above oil and gas reservoirs.",
    description:
      "We measure reservoir compaction and uplift, CO₂ storage integrity, and ground movement around wells and facilities. The same method is used at every site.",
    image: oilgas,
  },
  {
    slug: "geohazards",
    to: "/solutions/geohazards",
    number: "05",
    title: "Geohazards",
    tagline: "We detect landslides and subsidence across large areas.",
    description:
      "Wide-area InSAR screening shows active landslides, subsidence and tectonic motion across whole regions, before the changes are visible on the ground.",
    image: osowisko,
  },
  {
    slug: "structural",
    to: "/solutions/structural",
    number: "06",
    title: "Construction and buildings",
    tagline: "We measure buildings and nearby ground before, during and after construction.",
    description:
      "We produce a displacement history for each building, covering a single façade or a whole district, using archive and current data. Developers, contractors and property managers use that record.",
    image: budynekMonitoring,
  },
];

export const offeringBySlug = (slug: string) => offerings.find((o) => o.slug === slug);
