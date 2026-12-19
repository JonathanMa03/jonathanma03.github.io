const projects = [
    {
      name: "Interpretable Gene Programs or Foundation Models?",
      description:
        "A completed study comparing processed gene expression, sparse dictionary learning (SDL), and a frozen scGPT encoder for classifying 8,506 human pancreatic single cells across ten cell types with a common regularized multinomial logistic classifier. Expression achieved the highest held-out Macro-F1 (0.9939), followed by SDL (0.9810) and scGPT (0.9624); SDL compressed 2,000 genes into 64 coordinates with about 11 active atoms per validation cell. In nested donor-held-out evaluation, mean Macro-F1 was 0.9246 for expression, 0.9215 for SDL, and 0.8823 for scGPT. Repeated SDL fits preserved predictive performance but recovered only moderately stable atoms, showing that useful compression does not by itself establish reproducible biological gene programs.",
      results: [
        "Processed expression produced the strongest ordinary held-out Macro-F1 at 0.9939, followed by sparse dictionary learning at 0.9810 and frozen scGPT embeddings at 0.9624.",
        "Under the harder nested donor-held-out design, mean Macro-F1 was 0.9246 for expression, 0.9215 for sparse dictionary learning, and 0.8823 for scGPT.",
        "Sparse dictionary learning compressed 2,000 gene features into 64 coordinates with roughly 11 active atoms per validation cell while retaining most of the predictive performance.",
        "Repeated sparse-dictionary fits were predictively consistent but only moderately stable at the atom level, cautioning against treating every learned atom as a reproducible biological program.",
      ],
      tech: [
        "Python",
        "scikit-learn",
        "scGPT",
        "Single-Cell RNA-seq",
        "Sparse Dictionary Learning",
        "Multinomial Logistic Regression",
      ],
      link: "https://github.com/JonathanMa03/gene-complexity",
      category: "Biostatistics / Deep Learning / Optimization",
    },
    {
      name: "Sub-RPE En Face OCT Texture Heterogeneity and Visual Function Decline in Early Atrophic AMD",
      description:
        "An exploratory longitudinal imaging study of 82 eyes from 82 patients examining whether baseline sub-RPE en face OCT texture heterogeneity outside established persistent hypertransmission defects predicts later visual-function decline. The pipeline excludes broad HTD regions, extracts multiscale difference-of-Gaussian and GLCM texture features within a central 4-mm circle, and evaluates BCVA, LLVA, Moorfields acuity, and reading acuity with covariate-adjusted linear mixed models. Higher local-contrast fraction was associated with faster decline across all four functional outcomes, while baseline cross-sectional associations were not significant and GLCM features were comparatively weak. The findings are exploratory and require robustness testing and external validation.",
      results: [
        "The longitudinal analysis included 82 eyes, with 71, 51, and 31 eyes contributing 12-, 18-, and 24-month follow-up visits, respectively.",
        "A one-standard-deviation increase in high-local-contrast area fraction was associated with faster annual decline in BCVA (-2.2 letters), MAT (-2.9 letters), LLVA (-1.7 letters), and reading acuity (+0.06 logRAD).",
        "Bright- and dark-core fractions showed similar longitudinal associations, whereas conventional GLCM features were comparatively weak and baseline cross-sectional associations were not significant.",
        "These are exploratory associations independent of measured HTD burden; robustness studies, composite-score development, and external validation remain necessary.",
      ],
      tech: [
        "Python",
        "Retinal OCT",
        "Texture Analysis",
        "Difference-of-Gaussian",
        "GLCM",
        "Linear Mixed Models",
      ],
      link: "https://github.com/JonathanMa03/barcoding-amd",
      category: "Computer Vision / Biostatistics / Medical Imaging",
    },
    {
      name: "Modern AutoCrit: Automated Eligibility Criteria Extraction for Clinical Trials",
      description:
        "An LLM-powered framework for extracting, validating, and standardizing clinical trial eligibility criteria from ClinicalTrials.gov. The platform replaces LangChain dependencies with a modular OpenAI SDK architecture, integrates ICD-10 and RxNorm terminology normalization, and includes an independent validation agent that automatically compares extracted criteria against the original XML records. The system achieved an Exact Match score of 91.8% and an F1 score of 0.96 while supporting multiple foundation models, structured exports, desktop and command-line interfaces, and reproducible clinical NLP workflows.",
      results: [
        "The independent validation workflow reached 91.8% Exact Match and 0.96 F1 against reviewed eligibility-criteria records.",
        "The system preserves source provenance while converting free-text eligibility prose into reviewed atomic criteria and structured clinical fields.",
        "ICD-10, RxNorm, abbreviation expansion, and clinically aware semantic checks reduce terminology mismatch and distinguish lexically similar but clinically contradictory criteria.",
        "Structured logs, token monitoring, retries, tests, exports, and both command-line and desktop interfaces make the extraction workflow inspectable and reproducible rather than a one-off prompt pipeline.",
      ],
      tech: [
        "Python",
        "OpenAI SDK",
        "SQLite",
        "ICD-10",
        "RxNorm",
        "Cloudflare Workers",
        "Tkinter",
      ],
      link: "https://github.com/JonathanMa03/modern-autocrit",
      category: "NLP / Dashboarding / Explainable AI / Biostatistics",
    },
    {
      name: "TriAlign: Beyond Textual Similarity in Clinical Trial Eligibility Matching",
      description:
        "A completed local agent-assisted system for comparing extracted clinical-trial eligibility criteria with source checks, exact comparison tools, judge/critic reconciliation, abstention, and visible unmatched accounting. Its frozen corpus contains 3,537 criteria across 100 trials. On 405 scored criteria from 15 model-held-out trials, a fine-tuned context-aware MPNet importance model achieved 9.57-point trial-macro MAE versus 10.23 for TF-IDF plus ridge, but the paired 95% interval for the difference included zero. A saved comparison demonstrates evidence-linked scoring and shows how discarding unmatched criteria can radically change the result. Retrieval relevance, clinical agreement, and the trial-wide score remain independently unvalidated.",
      results: [
        "The frozen evaluation corpus contains 3,537 reviewed criteria from 100 clinical trials, including 405 scored criteria from 15 model-held-out trials.",
        "The context-aware MPNet importance regressor achieved 9.57-point trial-macro MAE, compared with 10.23 for TF-IDF plus ridge; the paired uncertainty interval still crossed zero.",
        "The model placed 62.2% of predictions within ten importance points and achieved 0.532 within-trial rank correlation.",
        "A saved trial comparison shows that excluding unmatched criteria can materially change the trial-wide score, motivating explicit unmatched accounting; clinical agreement and whole-score validity remain unestablished.",
      ],
      tech: [
        "Python",
        "MPNet",
        "TF-IDF / BM25",
        "BioLORD / BioBERT",
        "Agentic AI",
        "Clinical NLP",
      ],
      link: "https://github.com/JonathanMa03/trialign",
      category: "NLP / Dashboarding / Explainable AI / Biostatistics",
    },
    {
      name: "Digital Professor: Course-Aware Adaptive Tutoring and Assessment",
      description:
        "A completed course-aware tutoring prototype that uses instructor-assigned readings and a student's own typed, handwritten, or spoken work to choose the next grounded hint or question. The system preserves source provenance, confirms handwriting transcription, builds Student Evidence across attempts, supports adaptive quizzes, and gives instructors professor-mode activities with attendance and topic-level summaries. In a Calculus I demonstration it mapped six units and 32 concepts; an optional passage-support checker correctly classified 25 of 28 labeled examples without accepting an unsuitable passage. Learning gains, live-classroom effectiveness, privacy controls, and scalability remain future evaluation work.",
      results: [
        "The Calculus I demonstration mapped six instructional units and 32 concepts into a prerequisite-aware CourseContext, while retaining document version, page, and line provenance.",
        "An optional passage-support checker correctly classified 25 of 28 labeled cases, accepted no unsuitable passages, and missed three suitable passages; rules alone correctly classified 18 and accepted eight unsuitable passages.",
        "Automated activity testing verified that two simulated participants could join, rejoin, answer questions, and appear in instructor summaries while an unrelated activity remained isolated.",
        "The project demonstrates functioning tutoring and classroom workflows, not measured learning gains; live-classroom effectiveness, privacy, enrollment controls, and scale remain future evaluation work.",
      ],
      tech: [
        "Python",
        "FastAPI",
        "RAG",
        "Adaptive Assessment",
        "Agentic AI",
        "Tavus",
        "pytest",
      ],
      link: "https://github.com/digital-professor-lab/digital-professor",
      category: "Agentic AI / Educational AI / Software Engineering",
    },
    {
      name: "TronRL: Online Reinforcement Learning for Human-Agent Adaptation",
      description:
        "A custom human-versus-agent Tron environment for studying online reinforcement learning under nonstationary opponent behavior. The framework includes scripted baseline agents, PPO pretraining, gameplay logging, replay analysis, checkpointing, continual learning experiments, and infrastructure for evaluating adaptation speed and catastrophic forgetting.",
      results: [
        "The repository delivers a playable Pygame Tron environment with random, greedy, aggressive, and defensive scripted opponents plus a Gymnasium-compatible training interface.",
        "A Stable-Baselines3 PPO pipeline supports seeded training, convolutional feature extraction, TensorBoard logging, periodic checkpoints, and deterministic or stochastic evaluation.",
        "The evaluation harness records wins, losses, draws, reward, episode length, and collision types across configurable opponents, providing the measurement layer needed for adaptation experiments.",
        "Online policy updating and human-strategy adaptation remain research targets; the repository does not yet report a completed adaptation-speed or catastrophic-forgetting benchmark.",
      ],
      tech: [
        "Python",
        "Gymnasium",
        "Stable-Baselines3",
        "PyTorch",
      ],
      link:
        "https://github.com/JonathanMa03/tron-online-rl",
      category: "Reinforcement Learning / Software Engineering / Human-Agent Interaction",
    },
    {
      name: "DiffIndEye: Diffusion-Based Retinal OCT Inpainting",
      description:
        "A reproducible retinal OCT inpainting study comparing deterministic baselines with conditional DDPMs under synthetic stripe corruption. Telea inpainting was the strongest method (MSE 0.011, MAE 0.071, PSNR 28.58), followed by PDE diffusion (MSE 0.032, PSNR 22.81). The initial and U-Net DDPMs trained stably but produced substantially weaker reconstruction (PSNR 12.01 and 12.14), showing that successful denoising optimization does not guarantee anatomically coherent retinal recovery. The result establishes strong classical baselines and identifies spatial inductive bias, multi-scale features, and long-range anatomical continuity as the central next-step challenges.",
      results: [
        "Telea inpainting led the benchmark with mean MSE 0.011, MAE 0.071, and PSNR 28.58; PDE diffusion followed at MSE 0.032, MAE 0.151, and PSNR 22.81.",
        "Gaussian blur and zero-fill were substantially weaker, with PSNR values of 16.14 and 15.15, respectively.",
        "The initial DDPM and U-Net DDPM optimized stably but reached only 12.01 and 12.14 PSNR, with blur, layer misalignment, and loss of fine retinal boundaries.",
        "The negative result is scientifically useful: for this controlled local-corruption task, strong geometric inductive bias outweighed generative-model complexity, creating a clear benchmark for future attention, multi-scale, and uncertainty-aware models.",
      ],
      tech: [
        "Python",
        "PyTorch",
        "Medical Imaging",
        "OpenCV",
      ],
      link: "https://github.com/JonathanMa03/diff-in-eye",
      category: "Computer Vision / Biostatistics / Explainable AI",
    },
    {
      name: "CovarRecon-IPD: Approximate Individual Patient Data Reconstruction using Ant Colony Optimization",
      description:
        "A proof-of-concept framework for quantifying uncertainty in subgroup labels reconstructed from aggregate clinical-trial evidence. In a seeded 200-patient synthetic experiment, 5,000 feasible Monte Carlo assignments produced 12-month RMST treatment effects from -1.839 to 3.664 around a true-label effect of 1.290, while constraint-preserving simulated tempering found a much wider -6.761 to 6.774 range. A MAPLE handoff experiment satisfied all treatment/event count constraints and reproduced the true-label RMST effect closely (1.817 versus 1.765) despite only 54.5% label agreement, demonstrating that similar aggregate conclusions can conceal substantial patient-level non-identifiability. Richer clinical constraints and real-trial validation remain ongoing.",
      results: [
        "In the seeded 200-patient proof of concept, 5,000 feasible Monte Carlo assignments yielded RMST effects from -1.839 to 3.664, while the true-label effect was 1.290.",
        "Constraint-preserving simulated tempering reached -6.761 and 6.774, showing that random feasible sampling can substantially understate boundary uncertainty.",
        "In a separate 400-patient MAPLE integration test, reconstructed labels achieved only 54.5% agreement with hidden labels but satisfied every treatment/event count constraint; the RMST estimate was 1.817 versus a true-label value of 1.765.",
        "Fast extremal-optimization candidates were wider still, but they rely on a surrogate fitness score and require richer MAPLE constraint checks before being treated as valid scientific bounds.",
      ],
      tech: [
        "Python",
        "NumPy",
        "SciPy",
        "Survival Analysis",
        "Optimization",
      ],
      link:
        "https://github.com/JonathanMa03/covar-recon-IPD/tree/main",
      category: "Biostatistics / Computer Vision / NLP / Optimization",
    },
    {
      name: "Diffusion-Based Topic Evolution in Biomedical Literature",
      description:
        "An end-to-end framework that converts temporally grouped biomedical abstracts into HDBSCAN topic clusters, aligns them into lineages, measures semantic movement, and learns stochastic trajectory distributions with a PyTorch diffusion model. Analysis of early COVID-19 literature recovered persistent high-volume lineages in clinical care and public-health/workforce research alongside short-lived themes in infodemic analysis and mobility modeling. PCA trajectories showed that structural persistence does not imply semantic stability: a lineage can survive while its underlying meaning continues to drift. The diffusion component generates multiple plausible future paths, although calibrated forecasting and tighter lineage labeling remain ongoing work.",
      results: [
        "The pipeline produced interpretable lineage, cosine-similarity, movement-norm, PCA, and UMAP outputs across saved biomedical runs rather than relying on a single static topic model.",
        "Early COVID-19 analysis recovered persistent, high-volume Clinical Care & Patients and Public Health & Workforce Impact lineages alongside shorter-lived infodemic and mobility-modeling themes.",
        "Semantic trajectories varied substantially: some topics moved sharply while others remained nearly linear, demonstrating that structural persistence and semantic stability are distinct properties.",
        "The diffusion model represents topic evolution as a distribution of plausible trajectories rather than a single extrapolation; forecasting integration, calibration, and lineage-label refinement remain in progress.",
      ],
      tech: [
        "Python",
        "pandas",
        "PyTorch",
        "SQLite",
        "sentence-transformers",
        "plotly",
      ],
      link: "https://github.com/JonathanMa03/diffusion-topic-evaluation",
      category: "Deep Learning / NLP / Biostatistics",
    },
    {
      name: "Causal Survival Inference from Reconstructed IPD",
      description:
        "A Bayesian nonparametric framework for estimating causal treatment effects from reconstructed Kaplan–Meier data. Combines covariate augmentation, target-population reweighting, and uncertainty quantification via Dirichlet weighting, with a model-based NTR hazard extension. Demonstrates that reconstruction pipelines and modeling assumptions can materially change clinical conclusions.",
      results: [
        "The project links Kaplan-Meier reconstruction, auxiliary covariate generation, target-population weighting, and survival estimation in one auditable pipeline.",
        "Dirichlet weighting propagates uncertainty in patient weights into posterior survival contrasts instead of treating reconstructed patient records as fixed observations.",
        "Simulation and stress-test notebooks compare naive pooling, parametric balancing, and Bayesian nonparametric reweighting through bias, RMSE, and interval coverage.",
        "The implementation is best interpreted as a methodological framework: conclusions remain sensitive to reconstruction and survival-model assumptions, and broader real-data validation is still required.",
      ],
      tech: [
        "Python",
        "pandas",
        "numpy",
        "matplotlib"
      ],
      link: "https://github.com/JonathanMa03/NPBS-project-MaZhu",
      category: "Computer Vision / Biostatistics / Explainable AI",
    },
    {
      name: "CA-RNN: Calibration-Aware Recurrent Neural Networks",
      description:
        "My completed master's thesis develops CA-RNN, a one-step-ahead multivariate recurrent Gaussian forecaster that augments likelihood training with differentiable projected-PIT and chronological lagged PIT-moment penalties. The work establishes limits of finite calibration objectives and evaluates frequentist and variational Bayesian counterparts through calibration-weight sweeps, temporal ablations, paired financial experiments, a disjoint external asset panel, and controlled innovation-scale shifts. Heavier projected-PIT regularization reduced its target discrepancy over much of the development sweep while worsening proper scores; the lagged penalty improved selected development diagnostics; external financial evidence was mixed; and CA-RNN improved all reported criteria at both controlled scale increases. The project is packaged as a reproducible PyTorch library with leakage-safe splits, deterministic seeds, matched initialization, automated tests, structured artifacts, and prespecified bootstrap inference.",
      results: [
        "Projected-PIT regularization reduced its targeted calibration discrepancy across much of the development sweep, but stronger weights worsened proper scores and exposed a real calibration-sharpness tradeoff.",
        "The chronological lagged-PIT penalty improved selected development diagnostics, while evidence on the disjoint external financial panel remained mixed.",
        "Under controlled innovation-scale increases, CA-RNN improved every reported criterion at both tested shifts, providing the clearest evidence of robustness under the prespecified distribution change.",
        "Constructive counterexamples establish that finite PIT-grid and lagged-moment penalties cannot identify the full conditional forecast law, so the objective is presented as a targeted diagnostic rather than a universal calibration guarantee.",
      ],
      tech: [
        "Python",
        "PyTorch",
        "Variational Inference",
        "Probabilistic Forecasting",
        "Calibration",
        "Time Series"
      ],
      link: "https://github.com/JonathanMa03/innovative-droBVAR",
      category: "Deep Learning / Optimization / Finance",
    },
    {
      name: "Bayesian Hierarchical Modeling of Cancer Diagnoses",
      description:
        "Develops a three-level Bayesian hierarchical logistic regression model using SEER data to quantify how tumor, patient, and regional factors contribute to late-stage cancer diagnosis. Parameters are estimated with the No-U-Turn Sampler and assessed using effective sample sizes and convergence diagnostics, while intra-class correlations show that patient-level heterogeneity is substantially stronger than regional variation. A Gaussian Mixture Model applied to posterior patient effects identifies nine risk clusters characterized by age, sex, and tumor features, supporting more individualized early-detection strategies.",
      results: [
        "The three-level model separated tumor-, patient-, and regional-level variation in late-stage diagnosis while propagating posterior uncertainty through NUTS sampling.",
        "Intra-class correlations indicated that patient-level heterogeneity was substantially stronger than geographic-region variation.",
        "Clustering posterior patient effects with a Gaussian mixture model produced nine risk profiles differentiated by age, sex, and tumor characteristics.",
        "The study supports risk-stratified interpretation, while the observational design and registry variables do not establish causal effects or immediate clinical deployment.",
      ],
      tech: ["R", "Bayesian Hierarchical Modeling", "NUTS", "Gaussian Mixture Models", "SEER"],
      link: "https://absj.org/index.php/absj/article/view/114",
      category: "Statistical Learning / Data Pipelines / Biostatistics",
    },
    {
      name: "Comparative Analysis of BVARs with Flexible Innovation Distributions",
      description:
        "A rolling probabilistic-forecasting comparison of Gaussian, Student-t, two-regime mixture, and stochastic-volatility VARs for daily SPY, QQQ, DIA, and IWN returns. Across 101 one-step-ahead SPY forecasts, the mixture VAR achieved the best mean log predictive score (-1.9656), followed by Student-t (-2.1010), Gaussian (-2.1400), and stochastic volatility (-2.1809). The mixture model also produced the most conservative 5% expected shortfall (-2.8140) and showed smaller score deterioration during market stress, while Student-t residual scaling reduced excess kurtosis. The analysis supports non-Gaussian innovations for tail-aware forecasting, subject to a four-ETF sample, linear dynamics, fixed regimes, and substantial MCMC cost.",
      results: [
        "Across 101 rolling one-step-ahead SPY forecasts, mean log predictive score ranked the mixture VAR first (-1.9656), followed by Student-t (-2.1010), Gaussian (-2.1400), and stochastic volatility (-2.1809).",
        "The mixture VAR produced the most conservative 5% expected shortfall at -2.8140 and separated low- and high-volatility regimes that aligned with market-stress periods.",
        "Student-t innovations reduced standardized-residual kurtosis and provided the second-best predictive score, showing that even a relatively simple heavy-tail extension improved on the Gaussian benchmark.",
        "The ranking was qualitatively consistent under point and Bayesian estimation, but conclusions are limited to four U.S. equity ETFs, linear VAR dynamics, fixed mixture structure, and a computationally constrained MCMC design.",
      ],
      tech: ["Python","numpy","pandas","scipy","matplotlib","PyMC","yfinance"],
      link: "https://github.com/JonathanMa03/pmlproject-MaZhuTao-SP26",
      category: "Applied Statistics / Machine Learning / Economics",
    },
    {
      name: "Predicting Depression: A Comparative ML Approach",
      description:
        "Compares logistic regression and random forest classifiers for depression detection using a balanced, NSDUH-derived survey dataset with demographic and psychosocial predictors. Decision thresholds were tuned using the geometric mean to prioritize recall and reduce false negatives. Logistic regression achieved 78% accuracy, 88.96% recall, and a 0.9012 AUC, outperforming the random forest's 73.87% accuracy, 88.28% recall, and 0.8882 AUC while retaining greater interpretability.",
      results: [
        "Threshold-tuned logistic regression achieved 78.0% accuracy, 88.96% recall, and 0.9012 AUC at a 0.29 decision threshold.",
        "The random forest achieved 73.87% accuracy, 88.28% recall, and 0.8882 AUC at a 0.07 threshold.",
        "Logistic regression provided the stronger overall discrimination and a more interpretable coefficient-based model while preserving the high recall prioritized for screening.",
        "The balanced survey-derived dataset supports comparative modeling, not a clinical diagnostic claim; external calibration and prospective validation would be required for deployment.",
      ],
      tech: ["R", "CARET", "dplyr", "randomForest", "Classification", "ROC/AUC"],
      link: "https://github.com/JonathanMa03/Depression-Prediction",
      category: "Statistical Learning / Biostatistics",
    },
    {
      name: "Analyzing Youth Obesity and Health Inequality",
      description:
        "A public health analytics project investigating socioeconomic and racial disparities in adolescent obesity using nearly 40,000 observations from the National Survey of Children's Health (NSCH). The study combines logistic regression with average marginal effects, Concentration and Kakwani Indices, and the PRECEDE–PROCEED framework to quantify how income, healthcare access, parental education, and race influence obesity risk while evaluating equity in existing public health interventions.",
      results: [
        "The analysis integrates nearly 40,000 NSCH observations with pooled logistic regression and average marginal effects to compare obesity risk across socioeconomic and demographic groups.",
        "Concentration and Kakwani indices extend the analysis beyond average risk by measuring how obesity burden and intervention benefits are distributed across income groups.",
        "The PRECEDE-PROCEED framework connects statistical patterns to healthcare access, education, school context, diet, and physical activity, producing policy-relevant rather than purely predictive interpretation.",
        "Because the study is observational and relies on survey measures, the findings identify disparities and associations rather than individual-level causal effects.",
      ],
      tech: [
        "R",
        "Logistic Regression",
        "Survey Analysis",
        "Health Economics",
        "Inequality Metrics",
        "Public Health"
      ],
      link: "https://github.com/JonathanMa03/YouthObesity",
      category: "Economics / Applied Statistics",
    },
    {
      name: "Stock Price Forecasting Dashboard",
      description:
        "A modular neural-network forecasting application that retrieves historical market data from Yahoo Finance, supports exploratory analysis and model experimentation, and displays historical prices alongside forecasts in an interactive dashboard. Separate data collection, EDA, training, and dashboard modules—together with a notebook walkthrough and saved outputs—make the workflow easier to reproduce, inspect, and extend.",
      results: [
        "The completed application connects Yahoo Finance ingestion, exploratory analysis, neural forecasting, saved artifacts, and Plotly/Dash visualization in a modular workflow.",
        "Users can inspect historical prices and generated forecasts interactively while keeping data collection, model training, and presentation logic separated for reproducibility.",
        "Notebook walkthroughs and persisted outputs make experiments easier to audit and extend than an opaque end-to-end dashboard script.",
        "The repository demonstrates forecasting infrastructure rather than a validated trading strategy; it does not report evidence of profitable out-of-sample execution.",
      ],
      tech: ["Python", "yfinance", "pandas", "NumPy", "neuralforecast", "Plotly", "Dash"],
      link: "https://github.com/JonathanMa03/Stock-Forecaster",
      category: "Finance / Deep Learning / Dashboarding / Data Pipelines",
    },
    {
      name: "Market Behavior Analysis",
      description:
        "Analyzes Yahoo Finance price, volume, and return data to explain how stocks and sectors behave around major market events. The workflow combines exploratory time-series plots, before-and-after return densities, K-Means clustering on average return and volatility, and correlation heatmaps to surface sector sensitivities, co-movement, risk clusters, and potential diversification opportunities through a transparent and reproducible methodology.",
      results: [
        "The workflow produces before-and-after return distributions, price and volume views, correlation heatmaps, and K-Means groupings based on average return and volatility.",
        "The outputs make sector sensitivity, cross-asset co-movement, and risk clusters visible around selected historical market events.",
        "A reproducible separation of data, notebooks, source modules, and result artifacts supports transparent reruns with different assets or event windows.",
        "The project is exploratory: clusters and correlations summarize historical behavior but do not establish causal event effects or guarantee future diversification performance.",
      ],
      tech: ["Python", "yfinance", "pandas", "scikit-learn", "Matplotlib", "Seaborn", "hvPlot"],
      link: "https://github.com/JonathanMa03/Market-Shock-Behavior",
      category: "Dashboarding / Data Pipelines / Economics",
    },
  ];
  
  export default projects;
