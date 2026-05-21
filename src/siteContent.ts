import {
  Activity,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  Dna,
  LineChart,
  Microscope,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Client Login", to: "/login" },
];

export const services = [
  {
    slug: "single-cell",
    eyebrow: "Single-cell and spatial",
    title: "Single-cell and spatial transcriptomics",
    summary:
      "Resolve cellular diversity, tissue architecture, and disease-state shifts with end-to-end single-cell and spatial analysis.",
    icon: Microscope,
    metrics: ["10x Genomics workflows", "Cell typing", "Spatial neighborhoods"],
    bullets: [
      "Study design support for samples, replicates, and sequencing depth.",
      "QC, normalization, clustering, annotation, and differential expression.",
      "Spatial domain discovery, ligand-receptor analysis, and publication-ready figures.",
    ],
  },
  {
    slug: "multi-omics",
    eyebrow: "Multi-omics integration",
    title: "Multi-omics integration",
    summary:
      "Connect genomics, transcriptomics, epigenomics, proteomics, and clinical data into cohesive biological evidence.",
    icon: Network,
    metrics: ["RNA-seq", "ATAC-seq", "Proteomics"],
    bullets: [
      "Cross-platform harmonization and batch-aware integration.",
      "Pathway, network, and variant-to-expression interpretation.",
      "Decision-ready reports for translational and discovery teams.",
    ],
  },
  {
    slug: "machine-learning-biomarkers",
    eyebrow: "Predictive biomarker discovery",
    title: "Machine learning biomarkers",
    summary:
      "Build interpretable biomarker models that connect molecular signatures to response, risk, and patient stratification.",
    icon: BrainCircuit,
    metrics: ["Feature selection", "Model validation", "Explainability"],
    bullets: [
      "Train and validate models for classification, prognosis, and response prediction.",
      "Prioritize robust features using stability selection and biological context.",
      "Deliver transparent model summaries for scientific and clinical stakeholders.",
    ],
  },
];

export const caseStudies = [
  {
    title: "Immune microenvironment mapping",
    tag: "Oncology",
    result: "Identified three spatial immune niches associated with therapy response.",
    detail:
      "Single-cell RNA-seq and spatial transcriptomics were integrated to separate exhausted, activated, and stromal-associated immune programs.",
  },
  {
    title: "Multi-omics disease subtype discovery",
    tag: "Rare disease",
    result: "Reduced a heterogeneous cohort into four molecularly coherent subgroups.",
    detail:
      "Transcriptomic, variant, and proteomic signals were combined into pathway-level signatures for downstream validation.",
  },
  {
    title: "Biomarker model for cohort triage",
    tag: "Clinical research",
    result: "Produced an interpretable candidate panel for prospective study planning.",
    detail:
      "A compact feature set was selected from high-dimensional assay data and summarized in a dashboard-friendly report.",
  },
];

export const capabilities = [
  { icon: Dna, title: "Experimental design", text: "Assay planning, cohort structure, QC thresholds, and analysis plans." },
  { icon: Database, title: "Data engineering", text: "Clean pipelines for messy molecular, metadata, and clinical tables." },
  { icon: LineChart, title: "Statistical analysis", text: "Differential testing, pathway scoring, survival analysis, and uncertainty." },
  { icon: BarChart3, title: "Executive reporting", text: "Clear summaries for research, leadership, investors, and collaborators." },
];

export const dashboardStats = [
  { label: "Active projects", value: "8", icon: Activity },
  { label: "Reports ready", value: "14", icon: CheckCircle2 },
  { label: "Secure workspaces", value: "4", icon: ShieldCheck },
  { label: "Analyses queued", value: "23", icon: Sparkles },
];
