const experience = [
  {
    role: "Affiliate Researcher",
    organization:
      "Sharon Eccles Steele Center for Translational Medicine, University of Utah",
    period: "Jun 2026 — Present",
    tags: ["Research"],
    bullets: [
      "Developed computational pipelines to detect and quantify hypertransmission ('barcoding') in retinal OCT images for age-related macular degeneration (AMD), integrating Heidelberg Eye Explorer (HEYEX) segmentations and logistic-regression weighting to construct interpretable imaging biomarkers.",
      "Designed and evaluated classical computer vision and deep learning methods—including ResNet50 transfer learning, bounding-box localization, and Grad-CAM explainability—across more than 24,000 OCT B-scans, achieving approximately 93% held-out classification accuracy after layer-wise fine-tuning.",
      "Performed ROI perturbation, bootstrap validation, and segmentation-reliability analyses to test whether imaging features remained stable under realistic preprocessing and annotation changes.",
      "Collaborated with ophthalmologists, clinicians, and biostatisticians to develop manual annotation software, HIPAA-compliant imaging workflows, and clinically interpretable progression-risk models.",
      "Extended the work to a longitudinal study of 82 eyes, where greater sub-RPE local-contrast heterogeneity outside established hypertransmission defects was associated with faster decline across multiple visual-function measures; the findings remain exploratory and require external validation."
    ]
  },

  {
    role: "Teaching Assistant, Introduction to Data Science",
    organization: "Johns Hopkins University",
    period: "Aug 2026 — Dec 2026",
    tags: ["Leadership", "Academic"],
    bullets: [
      "Coordinated and proctored biweekly paper quizzes with four other teaching assistants for a class of 270 students, delegating grading and scanning responsibilities and documenting printer and scanner workflows for the teaching team.",
      "Led recitation sessions for the 270-student course, reinforcing Python-based data analysis, statistical learning concepts, and practical problem-solving through guided examples and live debugging.",
      "Supported students through the learning management system by publishing a technical setup guide, starting a dedicated Q&A thread, and logging concerns for timely instructional follow-up.",
      "Coordinated and maintained an assignment-tracking database for online students using Canvas LMS exports, Excel and Google Sheets validation workflows, and Python/pandas reconciliation scripts to monitor submissions, extensions, grading status, and unresolved records.",
      {
        prefix: "Developed ",
        linkLabel: "Quizzr",
        href: "https://github.com/JonathanMa03/quizzer",
        suffix:
          ", a context-augmented generation system that produces course-aligned quizzes, answer keys, and audits for assessment development and quality assurance.",
      },
      "Delivered a guest lecture on Gaussian Mixture Models to the full class, covering their probabilistic formulation, intuition, and use in model-based clustering.",
      "Hosted extended review office hours before major assessments, providing longer-form walkthroughs of course material, troubleshooting notebooks and technical setup issues, and answering individual and group questions."
    ]
  },

  {
    role: "Research Assistant (Finance)",
    organization: "Rutgers University",
    period: "Oct 2023 — May 2025",
    tags: ["Research", "Academic"],
    bullets: [
      "Built an end-to-end financial text analytics pipeline by collecting and preprocessing more than 7,500 earnings call transcripts from Capital IQ using Python and R for downstream sentiment and disclosure analysis.",
      "Developed a FinBERT-assisted sentiment annotation workflow combining structured prompt engineering with manual quality assurance to improve consistency across thousands of financial documents.",
      "Constructed a database of more than 23,500 equity analysts by integrating Capital IQ records with public biographies, institutional webpages, and CVs.",
      "Developed a Selenium/ChromeDriver entity-resolution workflow to investigate abbreviated and alternate names, reducing approximately 3,750 potential duplicate or uncertain matches to 1,800 candidates requiring manual review.",
      "Manually verified the remaining candidates and reduced the unresolved analyst count to 54 records, improving dataset completeness and identity matching for downstream empirical analysis."
    ]
  },

  {
    role: "Research Assistant (Health Economics)",
    organization: "Rutgers University",
    period: "Jan 2023 — May 2025",
    tags: ["Research", "Academic"],
    bullets: [
      "Conducted a systematic review of more than 60 health economics studies to identify quality-adjusted life years, healthcare-utilization measures, and socioeconomic determinants relevant to adolescent health research.",
      "Developed generalized linear mixed models with interaction effects using Youth Risk Behavior Survey data, comparing nested specifications through likelihood-ratio tests, information criteria, and diagnostic analyses.",
      "Designed structural equation models to study direct and indirect pathways connecting latent behavioral constructs with observed demographic and socioeconomic variables.",
      "Benchmarked economics curricula at peer universities, interviewed current economics students, and synthesized the evidence into recommendations for curriculum development, outreach, and increased program enrollment."
    ]
  },

  {
    role: "Research Assistant (Labor Economics)",
    organization: "Rutgers University",
    period: "Jan 2023 — Jan 2024",
    tags: ["Research", "Academic"],
    bullets: [
      "Reviewed the telecommunications and economic-development literature to identify causal strategies, variable definitions, and empirical growth models for a manuscript and conference presentation focused on Egypt.",
      "Implemented difference-in-differences models in STATA to estimate changes in regional economic outcomes around major telecommunications investments, testing alternative treatment definitions and specifications.",
      "Developed instrumental-variable models and evaluated first-stage relevance, weak-instrument diagnostics, overidentification tests, and specification sensitivity to address potential endogeneity.",
      "Estimated long-run telecommunications contributions using an augmented Solow growth model and compared functional forms and interaction structures for productivity, labor-market, and regional-development outcomes."
    ]
  },

  {
    role: "Teaching Assistant, Bayesian Statistics for Physical Sciences",
    organization: "Johns Hopkins University",
    period: "Jan 2026 — May 2026",
    tags: ["Academic"],
    bullets: [
      "Designed and graded coursework covering Bayesian inference, probabilistic modeling, and decision theory while developing detailed solution guides and constructive student feedback.",
      "Collaborated with the instructor to design exercises based on particle-detector experiments, astrophysics, and cosmology, connecting statistical inference to realistic physical-science problems.",
      "Created computational demonstrations and lecture materials illustrating Approximate Bayesian Computation (ABC), Markov chain Monte Carlo (MCMC), and Bayesian simulation using Python and Mathematica."
    ]
  },

  {
    role: "Statistics & Calculus Tutor",
    organization: "Rutgers University",
    period: "Jan 2022 — May 2025",
    tags: ["Academic"],
    bullets: [
      "Delivered more than 150 tutoring sessions in statistics and calculus, adapting mathematical concepts for students across finance, economics, nursing, engineering, and the natural sciences.",
      "Designed supplemental instruction sessions emphasizing conceptual understanding, problem-solving strategy, and exam preparation, contributing to an approximately 15% increase in average exam performance among participating students.",
      "Mentored students on quantitative reasoning, coursework, and academic planning by adapting explanations to different learning styles and connecting mathematical methods to discipline-specific decisions."
    ]
  },

  {
    role: "Co-Founder & Secretary, Student Finance Association",
    organization: "Rutgers University",
    period: "Oct 2022 — May 2025",
    tags: ["Leadership"],
    bullets: [
      "Advised organizational strategy and coordinated more than 20 professional-development, networking, and educational events, contributing to approximately 400% membership growth.",
      "Maintained executive-board schedules, meeting records, operational documentation, and the organization's internal handbook ('The Big Book of SFA') to improve leadership continuity and knowledge transfer.",
      "Designed targeted recruitment and outreach campaigns, coordinated campus advertising, and strengthened relationships with faculty, alumni, and industry partners while mentoring incoming executive-board members."
    ]
  },
];

export default experience;
