---
title: CA-RNN Master's Thesis Details
category: Research
enabled: true
sourceUrl: /projects
---

# CA-RNN master's thesis

## Thesis identity and short answer

Jonathan Ma's completed 2026 Johns Hopkins MSE thesis is titled **Calibration-Aware Recurrent Neural Networks for Multivariate Probabilistic Forecasting under Distribution Shift**. It develops CA-RNN, a one-step-ahead multivariate recurrent Gaussian forecaster that supplements negative log-likelihood training with differentiable penalties for distributional and temporal calibration. Dr. Luhao Zhang advised the thesis. The code and research artifacts are available in the [CA-RNN repository](https://github.com/JonathanMa03/innovative-droBVAR).

## Research problem and motivation

Probabilistic forecasts should describe the full uncertainty around future outcomes, not only predict a mean. Likelihood-trained neural forecasters can fit historical data well while producing predictive distributions that are miscalibrated, especially after a distribution shift. The thesis asks whether calibration can be targeted directly during recurrent-model training, whether temporal dependence remains in probability integral transforms (PITs), and whether improvements in calibration diagnostics translate into better proper scores and out-of-distribution forecasts.

## Research questions

The thesis studies three main questions. First, how does the weight on a projected-PIT calibration penalty change calibration discrepancy and proper scoring rules? Second, after projected-PIT regularization is present, does a chronological lagged PIT-moment penalty add value? Third, how does CA-RNN compare with a likelihood-trained RNN on a disjoint external financial panel and under an isolated innovation-scale shift in a controlled autoregression? The study treats calibration diagnostics and proper scores as distinct outcomes rather than assuming that one guarantees the other.

## CA-RNN model and objective

CA-RNN produces a history-dependent multivariate Gaussian forecast with a learned mean and full covariance matrix. Its training objective combines joint negative log likelihood, an established projected-PIT penalty, and a chronological lagged PIT-moment penalty. Random projections reduce the multivariate forecast to scalar directions, where PIT uniformity can be assessed on a finite grid. The temporal penalty measures lagged products of PITs centered at one half, targeting residual serial dependence while preserving chronological order. CA-RNN refers to the recurrent model trained with this combined calibration-aware objective.

## Frequentist and Bayesian implementations

The research implements frequentist RNN and CA-RNN models and variational Bayesian counterparts, BRNN and CA-BRNN. All use history-dependent full-covariance Gaussian forecast heads so model comparisons isolate the effect of calibration-aware training as much as possible. The Bayesian versions represent parameter uncertainty through variational inference, while the frequentist versions use point-estimated network weights. The thesis does not claim that the Bayesian variants universally outperform the frequentist ones.

## Theoretical contributions

The thesis establishes several limits of finite calibration objectives. Distinct predictive distributions can agree at every point on a finite PIT evaluation grid, so a small grid discrepancy does not identify the correct forecast law. A constructed stationary dependent process has uniform PIT marginals and zero linear lag moments at every positive lag, showing that these diagnostics do not rule out all temporal dependence. The analysis also shows how smoothing and finite-batch variability contribute to expected calibration loss even under uniform PITs, and gives an example where better finite-grid agreement coexists with worse proper-score regret.

## Experimental design and data

Every experiment uses one-step-ahead forecasting and leakage-safe chronological splits. The empirical study includes a calibration-weight sweep, a fixed-budget temporal-penalty ablation, paired multi-seed comparisons on a development financial panel, a prespecified disjoint four-asset external panel, and replicated Gaussian autoregressions with controlled increases in innovation scale. Comparators include likelihood-trained RNNs and classical historical, VAR, and VAR-GARCH forecasts where appropriate. The design separates model development from external evaluation and includes moving-block bootstrap sensitivity analyses.

## Evaluation and statistical inference

The thesis evaluates projected-PIT discrepancy, absolute coverage error, interval score, Energy Score, and point-prediction error such as RMSE or MSE. Calibration metrics diagnose particular aspects of a predictive distribution; proper scores evaluate the quality of the distribution as a whole. Paired seeds, frozen artifacts, prespecified comparisons, and moving-block bootstrap intervals are used to characterize uncertainty. The interpretation emphasizes effect estimates and intervals rather than treating every lower point estimate as decisive evidence.

## Finding: calibration-weight tradeoff

Increasing the projected-PIT penalty weight reduced projected-PIT discrepancy over much of the development sweep, but it also worsened proper scores. This is a central result: directly optimizing a finite calibration diagnostic can improve that diagnostic without improving, and sometimes while degrading, the overall predictive distribution. The finding supports the thesis's theoretical warning that finite-grid calibration agreement and proper-score quality are not interchangeable.

## Finding: temporal calibration penalty

In the development-panel ablation, adding the chronological lagged PIT-moment penalty after projected-PIT regularization lowered interval score and absolute coverage error. This suggests that explicitly targeting temporal PIT structure can improve selected development diagnostics beyond the projected marginal-calibration penalty alone. The result is scoped to the evaluated design and is not presented as proof that the lagged penalty detects or removes every form of serial dependence.

## Finding: financial panels and external evaluation

CA-RNN produced lower projected-PIT point estimates than the likelihood-trained RNN on both financial panels. On the prespecified external panel, however, the projected-PIT difference between CA-RNN and RNN was unresolved, while the Energy Score interval favored RNN. Supplementary sensitivity intervals included zero for projected-PIT differences on both panels and favored RNN for MSE and Energy Score. Therefore, the thesis does not claim blanket superiority on financial data: the evidence shows improved calibration point estimates alongside unresolved calibration uncertainty and worse proper-score evidence externally.

## Finding: controlled innovation-scale shifts

In replicated Gaussian autoregression experiments, the innovation scale was increased while the underlying mechanism remained controlled. CA-RNN performed better than RNN on all reported evaluation criteria at both tested scale increases. This is the clearest favorable distribution-shift result in the thesis, but it applies to the controlled innovation-scale interventions studied and should not be generalized to every kind of distribution shift.

## Overall conclusion and research takeaway

The thesis shows that calibration-aware training can materially change forecast behavior, but its benefits are criterion- and setting-dependent. Calibration diagnostics may improve while a proper score worsens, and a lower point estimate may remain statistically unresolved. CA-RNN was strongest under the controlled scale shifts, while the external financial evaluation provided mixed evidence. The broader contribution is a careful framework for developing, stress-testing, and interpreting calibration-aware neural forecasts without equating a single diagnostic with distributional correctness.

## Limitations and responsible interpretation

The projected-PIT objective uses finitely many projections, grid points, and samples, so it cannot certify the full multivariate predictive law. The lagged moment penalty targets selected linear moments and cannot eliminate all forms of temporal dependence. Financial panels are limited empirical environments, and the controlled autoregression isolates only one shift mechanism. Results depend on the evaluated architectures, budgets, horizons, and metrics. Tofu should describe the external financial result as mixed or unresolved, never as proof that CA-RNN universally beats RNN, Bayesian models, or classical forecasts.

## Reproducibility and research engineering

The project is organized as an installable PyTorch research package with leakage-safe chronological data splits, deterministic seeds, matched initialization for controlled comparisons, validation-based checkpointing, resumable runs, automated tests, and structured experiment logs. Confirmatory work uses frozen protocols and artifacts, CSV and NPZ outputs, SHA-256 integrity checks, and scripts that regenerate reported results. The manuscript preserves negative and mixed findings rather than selecting only favorable metrics, supporting transparent and reproducible research practice.

## Repository, degree, and advisor

- Thesis: **Calibration-Aware Recurrent Neural Networks for Multivariate Probabilistic Forecasting under Distribution Shift**
- Author: Jonathan Ma
- Degree: Master of Science in Engineering in Applied Mathematics and Statistics, Johns Hopkins University
- Completion: December 2026
- Advisor: Dr. Luhao Zhang
- Repository: [JonathanMa03/innovative-droBVAR](https://github.com/JonathanMa03/innovative-droBVAR)
