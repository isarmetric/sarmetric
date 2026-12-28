export type GlossaryTerm = {
  slug: string;
  term: string;
  shortDefinition: string;
  body: string[];
  relatedSlugs: string[];
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "insar",
    term: "InSAR",
    shortDefinition:
      "Interferometric Synthetic Aperture Radar: a satellite technique that measures the displacement of ground and structures with accuracy up to 1mm.",
    body: [
      "InSAR (Interferometric Synthetic Aperture Radar) compares radar images of the same place taken at different times. Small changes in the phase of the radar signal correspond to surface displacement along the satellite line of sight.",
      "Unlike optical imagery, InSAR works through cloud and smoke and at night, because SAR is an active microwave sensor. That makes it the basis for continuous space monitoring of infrastructure, mines, reservoirs and geohazards.",
      "SAR Metrics processes InSAR measurements into time series, maps and alerts available on a web platform and by API, so action can be taken before displacement causes damage.",
    ],
    relatedSlugs: ["sar", "interferometry", "ps-insar", "space-monitoring"],
  },
  {
    slug: "ps-insar",
    term: "PS-InSAR",
    shortDefinition:
      "Persistent Scatterer InSAR: a method that tracks points which reflect the radar signal consistently across long series of images and measures their displacement with accuracy up to 1mm.",
    body: [
      "PS-InSAR (Persistent Scatterer InSAR) uses points that stay coherent across many consecutive satellite passes: rooftops, bridges, rail tracks, rock outcrops and other natural and engineered features.",
      "Long time series for those points reveal slow deformation trends, seasonal cycles and anomalies that would be lost in averaged regional results.",
      "SAR Metrics applies PS-InSAR processing where an asset needs a dense network of points and a displacement history with accuracy up to 1mm, then adds analytics and alerts.",
    ],
    relatedSlugs: ["insar", "persistent-scatterer", "millimetric-displacement"],
  },
  {
    slug: "sar",
    term: "SAR",
    shortDefinition:
      "Synthetic Aperture Radar: an active satellite sensor that images the Earth's surface day and night, in any weather.",
    body: [
      "Synthetic Aperture Radar (SAR) transmits microwave pulses and records their echo. The satellite's motion is used to synthesize a very long antenna, which produces high-resolution images without sunlight.",
      "Modern constellations, including Sentinel-1 and commercial small satellites, return over the same areas regularly. This builds the archives that InSAR analytics relies on.",
      "SAR Metrics processes series of SAR images into displacement data for industry, infrastructure and civil protection.",
    ],
    relatedSlugs: ["insar", "interferometry", "space-monitoring"],
  },
  {
    slug: "interferometry",
    term: "Interferometry",
    shortDefinition:
      "The comparison of two SAR images to determine the phase difference that corresponds to surface displacement.",
    body: [
      "Radar interferometry forms an interferogram from two complex SAR images of the same area. The phase difference carries information about the change in distance between the satellite and the ground.",
      "After accounting for orbit geometry, topography and atmospheric effects, the remaining phase change is interpreted as displacement of the ground or a structure.",
      "Interferometry is the step between raw SAR data and the InSAR analytics used in monitoring.",
    ],
    relatedSlugs: ["sar", "insar", "ground-deformation"],
  },
  {
    slug: "ground-deformation",
    term: "Ground deformation",
    shortDefinition:
      "Change in the position of the Earth's surface over time: subsidence, uplift, landslides and tectonic motion.",
    body: [
      "Ground deformation is any measurable displacement of the surface: slow subsidence under cities, pit slope movement at mines, landslide creep, or compaction above oil and gas reservoirs.",
      "Satellite InSAR can map deformation over large areas and reconstruct years of its history from SAR archives, often from a period before any ground instruments were installed.",
      "Knowing how deformation develops helps to prioritize inspections, plan reinforcement and reduce risk.",
    ],
    relatedSlugs: ["insar", "millimetric-displacement", "space-monitoring"],
  },
  {
    slug: "persistent-scatterer",
    term: "Persistent scatterer",
    shortDefinition:
      "A point that reflects the radar signal consistently, stays coherent across many SAR images and can therefore be tracked over time.",
    body: [
      "A persistent scatterer (PS) is a point on the ground that returns a strong, repeatable radar echo on every satellite pass. Typical examples are metal structures, building corners, bridges and exposed rock.",
      "PS-InSAR time series are built on these points. They make it possible to measure millimeter-scale displacement even in complex urban or industrial settings.",
      "A dense network of persistent scatterers gives cities and infrastructure corridors a set of measurement points.",
    ],
    relatedSlugs: ["ps-insar", "insar", "millimetric-displacement"],
  },
  {
    slug: "space-monitoring",
    term: "Space monitoring",
    shortDefinition:
      "Observing assets and regions from orbit with satellite sensors such as SAR, continuously and over large areas.",
    body: [
      "Space monitoring uses Earth-observation satellites to keep watch over critical assets and regions without building dense ground networks everywhere.",
      "Monitoring based on SAR radar is suited to measuring displacement. It works regardless of weather and time of day, at scales from a single structure to an entire basin.",
      "SAR Metrics delivers space monitoring as InSAR analytics: baselines, site-level monitoring, historical analysis and alerts.",
    ],
    relatedSlugs: ["insar", "sar", "wide-area-monitoring"],
  },
  {
    slug: "millimetric-displacement",
    term: "Millimetric displacement",
    shortDefinition:
      "Displacement of ground or structures on the order of millimeters, measured by satellite radar interferometry.",
    body: [
      "Millimetric displacement means that the movement being detected and tracked is on the order of millimeters per year or between consecutive satellite passes. That is far below what can be noticed early by eye.",
      "InSAR measures the change in radar signal phase along the satellite line of sight and converts it into displacement time series for selected points and areas.",
      "Millimeter-scale signals often precede visible cracking, tilt and failure. They give time to respond.",
    ],
    relatedSlugs: ["insar", "ps-insar", "ground-deformation"],
  },
  {
    slug: "satellite-radar",
    term: "Satellite radar",
    shortDefinition:
      "Radar observation from orbit, usually with SAR, used to image terrain and measure change regardless of daylight and cloud cover.",
    body: [
      "Satellite radar is a microwave imaging system carried on board a satellite. In civilian use the dominant type is Synthetic Aperture Radar (SAR).",
      "The sensor illuminates the ground itself, so it images day and night, in any weather. That is what makes continuous, regular monitoring possible.",
      "SAR Metrics bases its InSAR analytics on radar data archives and on commercial imagery ordered over specified areas.",
    ],
    relatedSlugs: ["sar", "insar", "space-monitoring"],
  },
  {
    slug: "wide-area-monitoring",
    term: "Wide-area monitoring",
    shortDefinition:
      "Screening large areas, such as transport corridors, basins and cities, for ground displacement using consistent satellite coverage.",
    body: [
      "Wide-area monitoring uses series of SAR images to produce displacement maps and point out places that need attention, without first surveying each asset individually.",
      "It is usually the first step in geohazard assessment, insurance portfolio analysis and monitoring programs for infrastructure networks.",
      "Once higher-risk locations are identified, site-level monitoring increases the resolution and frequency of measurement over critical sites.",
    ],
    relatedSlugs: ["space-monitoring", "insar", "ground-deformation"],
  },
];

export const glossaryBySlug = (slug: string) =>
  glossaryTerms.find((term) => term.slug === slug);

export const glossarySlugs = glossaryTerms.map((term) => term.slug);
