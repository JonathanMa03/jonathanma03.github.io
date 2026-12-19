---
title: TriAlign - Beyond Textual Similarity in Clinical Trial Eligibility Matching
category: Research
enabled: true
sourceUrl: /projects
---

# TriAlign project

## Project purpose and short answer

TriAlign is Jonathan Ma and Jiatong Gao's completed local agent-assisted prototype for comparing two clinical trials' extracted eligibility criteria. It retrieves possible counterparts, checks source quality, assesses requirement agreement, predicts criterion importance, retains unmatched requirements, and exposes how each criterion affects an aggregate score. It operates on extracted criteria and does not perform raw-protocol extraction. The project is available in the [TriAlign repository](https://github.com/JonathanMa03/trialign).

## Frozen corpus and partitions

The frozen corpus contains 3,537 reviewed criteria across 100 trials. It preserves source text, parent statements, inclusion or exclusion roles, clinical entities, numeric fields, and context. Family-aware development exposure informed partitions: 68 training trials with 2,665 records, 15 validation trials with 379 records, 15 test trials with 451 records, and two quarantined trials with unresolved linked-study identities. Of the test records, 405 had frozen numerical importance targets and 46 were deferred before scoring.

## Agent-assisted comparison workflow

TriAlign uses lexical and dense retrieval to propose criterion counterparts, followed by a clinical-concept gate and one-to-one assignment. Source checks inspect role, fragments, missing context, and conflicting qualifiers. Supported numeric or logical cases use exact comparison tools. Context-dependent cases use a structured judge proposal, a blind second assessment given the same sources, and critic reconciliation. Proposals require valid evidence, critic acceptance, and score disagreement no greater than 0.15; otherwise the system escalates or abstains.

## Importance model

Criterion importance represents how much removing a requirement would change the intended population, treatment suitability, or safety requirements. A fine-tuned MPNet model encodes structured and source fields, trial title, and governing context. Its 768-dimensional representation feeds layer normalization, a 128-unit GELU and dropout hidden layer, and a sigmoid output. The encoder and prediction head are fine-tuned together. Inputs use overlapping windows so long contexts are retained rather than silently truncated.

## Held-out importance results

On 405 scored criteria from 15 model-held-out trials, fine-tuned MPNet achieved 9.57-point trial-macro MAE, 9.75 pooled MAE, 13.28 RMSE, 0.532 mean within-trial Spearman correlation, and 62.2 percent of predictions within ten points. TF-IDF plus ridge achieved 10.23 trial-macro MAE, 10.16 pooled MAE, 13.24 RMSE, 0.467 correlation, and 57.3 percent within ten points. Fine-tuned MPNet improved the primary point estimate but not RMSE.

## Statistical interpretation of the model comparison

Fine-tuned MPNet's trial-macro MAE was 0.66 points lower than TF-IDF plus ridge, a 6.4 percent relative reduction. The paired whole-trial bootstrap 95 percent interval was [-1.71, 0.54], so superiority over TF-IDF was not established. Unadjusted intervals favored fine-tuned MPNet over the training-mean constant and frozen MPNet plus ridge. These findings concern fixed models and human-approved non-expert references from only 15 test trials; they do not establish expert clinical validity.

## Retrieval baselines and what was not validated

TF-IDF, MPNet, BioLORD, BM25, and BioBERT each generated five distinct cross-trial neighbors for all 3,537 criteria, producing 88,425 saved rows. Checks confirmed complete coverage, finite scores, absence of self or same-trial matches, and repeated-run consistency for the repeated methods. No independently judged retrieval benchmark was completed, so the report makes no Precision@5, recall, nDCG, or retrieval-superiority claim. Runtime and repeatability demonstrate implementation behavior, not clinical relevance.

## Trial-wide scoring and unmatched criteria

Importance weights are normalized within each trial, and each trial contributes half of the total score. Matched criteria receive assessed agreement; unverified unmatched criteria retain their importance budget and default to zero agreement. Evidence-linked contribution bars reconcile exactly to the score. The calculation is symmetric and descriptive. Its clinical thresholds, directional meaning, importance anchors, unmatched penalty, and agreement magnitudes have not been clinically calibrated.

## Saved comparison and accounting sensitivity

The saved demonstration compared two trials with 67 and 136 extracted records. Twelve pairs were assigned and 179 records remained unverified and unmatched. The normalized score was 11.20 out of 100: unmatched criteria accounted for 85.43 loss points and matched-rule disagreement for 3.37 points. Ignoring unmatched records and renormalizing produced 76.89, while equal criterion weights produced 10.19. The conditional unresolved-assumption range was [10.60, 97.24], exposing extreme sensitivity to matching and missing-evidence assumptions.

## Useful behavior and observed failures

The system identified threshold and timing differences in a bilirubin comparison and abstained when a pregnancy-test fragment lacked enough governing context. Important failures remained: related NSCLC diagnosis criteria were left unmatched, an ECOG rule was paired across different trial stages, and repeated pregnancy, lactation, and surgery rules exposed parent-text and scope problems. Eleven accepted proposals in the demonstration are pipeline dispositions, not eleven clinically proven predictions.

## Dashboard and explainability

The local dashboard supports saved-corpus selection, exact trial search, compatible uploads, provider settings, progress, cancellation, and run-local review. Results include a trial-grouped criterion graph, additive contribution bars, cumulative criterion paths, matched and unmatched tables, source evidence, and editable saved comparisons. Workbooks export readable evidence, while saved runs preserve settings, usage, timing, and ordered traces. Graph spacing has no clinical-distance meaning, and the contribution bars are only Shapley-style rather than formal Shapley estimates.

## Reproducibility and research practice

The submission includes source data, model weights, all held-out predictions, 46 deferred targets, validation cases, all demonstration assessments, 179 unmatched records, five retrieval-neighbor files, and summary metrics. A manifest records file hashes, and a checksummed approval record binds human confirmation to the exact workbooks. Standalone commands verify integrity, regenerate predictions and metrics, reproduce bootstrap intervals, and reconstruct the saved score without API calls. Fresh contextual comparisons require the user's own model-provider access.

## Limitations and responsible interpretation

The importance references were human approved but non-expert, without independent clinical adjudication or inter-rater reliability. Repeated clinical language can cross family-aware partitions, and missing targets may make the scored subset easier. Atomic extraction can detach timing or exceptions, matching can reject synonyms, and unmatched assumptions can dominate the score. Clinical retrieval relevance, agreement accuracy, importance calibration, population restrictiveness, and the whole-trial score remain unvalidated. TriAlign should be described as an explainable research prototype, not a clinically validated decision system.

## Contributions and repository

Jonathan Ma contributed Modern AutoCrit extraction and corpus review, source and annotation workflows, agent orchestration, exact tools, evidence review, importance training and held-out evaluation, normalized scoring, the dashboard, visual explanations, and human review. Jiatong Gao contributed the TF-IDF, MPNet, and BioLORD retrieval baselines, shared ranking format, full-corpus baseline runs, repeatability checks, scoring controls, and evaluation feedback. Repository: [JonathanMa03/trialign](https://github.com/JonathanMa03/trialign).
