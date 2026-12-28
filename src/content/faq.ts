export type FaqEntry = {
  question: string;
  answer: string;
};

export const siteFaqs: FaqEntry[] = [
  {
    question: "What is InSAR analytics?",
    answer:
      "InSAR analytics converts satellite interferometric measurements into displacement maps, time series, trends and alerts. SAR Metrics processes series of SAR images and makes the results available on a web platform, as files and by API, so teams can manage the risk from ground and structural movement.",
  },
  {
    question: "How accurate is satellite displacement measurement?",
    answer:
      "With suitable viewing geometry and signal coherence, InSAR measures the displacement of persistent scatterers along the satellite line of sight with accuracy up to 1mm, comparable to ground-based methods under suitable conditions. Accuracy depends on viewing geometry, atmospheric conditions, land cover and the processing method. We scope the analysis to the asset and region.",
  },
  {
    question: "Does space monitoring work through cloud and at night?",
    answer:
      "Yes. Synthetic Aperture Radar (SAR) is an active microwave sensor, so it images the ground through cloud and smoke, including at night. That reliability is one of the main reasons radar is chosen over optical imagery alone for continuous monitoring.",
  },
  {
    question: "Which industries are SAR Metrics InSAR solutions designed for?",
    answer:
      "Our solutions are designed for road and rail infrastructure operators, construction companies and developers, mines, the oil and gas sector, insurers and civil protection services. They apply wherever knowing about millimeter-scale displacement reduces risk or helps establish liability.",
  },
  {
    question: "Can past displacement be reconstructed?",
    answer:
      "Yes. SAR archives make it possible to reconstruct displacement history, often back to the early 1990s depending on coverage of the area. Archive analysis helps to establish the cause of damage, define a baseline and assess whether claims are justified.",
  },
  {
    question: "How are results delivered?",
    answer:
      "Results include displacement maps, point time series, exports to GeoJSON, raster and tabular formats, a web platform and an alerting API. We match the delivery format to how your engineers and risk teams work.",
  },
  {
    question: "What is the difference between wide-area and site-level monitoring?",
    answer:
      "Wide-area monitoring is a fast screening of entire regions and portfolios that shows which places need attention. Site-level monitoring increases the detail and frequency of measurement over critical assets once the risk locations are known. Many programs combine both.",
  },
  {
    question: "How do we get started?",
    answer:
      "Tell us the asset or area. We check the available SAR data, propose a monitoring design and, in many cases, show initial results from archive data before you commit to ongoing monitoring.",
  },
];

export const insarAnalyticsFaqs: FaqEntry[] = [
  {
    question: "How is InSAR analytics different from raw SAR imagery?",
    answer:
      "A raw SAR image shows how the surface reflects the radar signal. InSAR analytics derives displacement from phase changes over time and presents it as maps, trends and alerts that decisions can be based on.",
  },
  {
    question: "What decisions does InSAR analytics support?",
    answer:
      "Most often: where to send an inspection, when to scale back operations, whether a slope is accelerating, how a structure has moved since construction finished, and how to assess ground-motion risk, for example when underwriting a policy.",
  },
  {
    question: "Are ground instruments needed?",
    answer:
      "They are not required, but they remain useful for calibration and local confirmation of results. InSAR analytics adds wide coverage and many years of history, including in places where sensors were never installed.",
  },
];

export const insarSolutionsFaqs: FaqEntry[] = [
  {
    question: "What InSAR solutions does SAR Metrics offer?",
    answer:
      "Monitoring for each industry: infrastructure and rail, mining, construction, oil and gas, insurance and geohazard protection. All solutions use the same satellite radar technology.",
  },
  {
    question: "Can one program cover different types of assets?",
    answer:
      "Yes. A typical program starts with a regional baseline and then adds site-level monitoring of priority assets. Shared processing and a single delivery format keep such a program consistent.",
  },
  {
    question: "How quickly can monitoring start?",
    answer:
      "Analysis based on archive data can usually start within days to weeks, depending on the size of the area and the scope of results. The frequency of ongoing measurement depends on satellite availability and the imaging schedule.",
  },
];

export const spaceMonitoringFaqs: FaqEntry[] = [
  {
    question: "What does space monitoring give asset owners and operators?",
    answer:
      "The ability to observe ground and structural displacement from orbit at scale, without installing sensors on every kilometer of a route or at every asset in a portfolio.",
  },
  {
    question: "Is space monitoring only suitable for large areas?",
    answer:
      "No. The same SAR data is used both to screen entire regions and to produce time series for individual buildings. Programs usually combine regional context with monitoring of selected assets.",
  },
  {
    question: "How does SAR Metrics space monitoring relate to InSAR?",
    answer:
      "Our space monitoring is based on InSAR. It covers radar image acquisition, interferometric processing, analytics and alerts, in a form ready for everyday use.",
  },
];
