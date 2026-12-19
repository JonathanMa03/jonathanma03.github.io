---
title: Interpretable Gene Programs or Foundation Models?
category: Research
enabled: true
sourceUrl: /projects
---

# Gene-complexity project

## Project question and short answer

Jonathan Ma and collaborators compared whether a sparse representation learned directly from pancreatic cells could classify cell type as well as a frozen single-cell foundation model. They evaluated processed gene expression, sparse dictionary learning (SDL), and a frozen scGPT encoder with the same family of regularized multinomial logistic classifiers. Expression performed best, SDL preserved most of that performance with substantial compression, and the evaluated scGPT representation ranked third. The project is available in the [gene-complexity repository](https://github.com/JonathanMa03/gene-complexity).

## Data and shared cohort

The study used the human subset of the Baron pancreas single-cell RNA-sequencing dataset. After removing four classes with fewer than 30 cells, the shared cohort contained 8,506 cells from four donors and ten cell types. Classical preprocessing normalized library size, applied a log transformation, and selected 2,000 high-variance genes using training data only. The scGPT comparison used a fixed custom checkpoint pretrained on 1.6 million sampled cells; 1,879 of the 2,000 panel genes mapped to its vocabulary.

## Compared representations

The expression baseline used processed gene features directly. SDL learned 64 signed gene-pattern atoms and represented each cell with an L1-regularized sparse code. The frozen scGPT encoder produced 128-dimensional normalized CLS embeddings. Each representation received its own L2-regularized multinomial logistic classifier, with regularization tuned using validation data. This common downstream classifier made the accessible predictive information in each representation easier to compare, although the representations used different input transformations.

## Main held-out classification results

On 1,275 held-out cells from the shared donor pool, processed expression achieved Macro-F1 0.9939, accuracy 0.9945, balanced accuracy 0.9937, and log loss 0.0195. SDL achieved Macro-F1 0.9810, accuracy 0.9890, balanced accuracy 0.9779, and log loss 0.0370. The frozen scGPT representation achieved Macro-F1 0.9624, accuracy 0.9686, balanced accuracy 0.9556, and log loss 0.0965. These results favor expression for prediction in this cohort.

## Compression result

SDL reduced the representation from 2,000 gene coordinates to 64 atom coefficients, a 31.25-fold dimensionality reduction. Validation cells used about 10.89 active atoms on average, or 17.02 percent of the dictionary. SDL therefore retained strong classification performance with a much smaller and sparse representation. Its clearest demonstrated advantage was compression, not higher predictive accuracy than expression.

## Donor-held-out generalization

The retrospective nested evaluation held out each of four donors in turn and fit preprocessing, dictionaries, scaling, and classifier tuning only within the remaining donors. Mean donor Macro-F1 was 0.9246 for expression, 0.9215 for SDL, and 0.8823 for scGPT. Expression exceeded SDL for three donors, while SDL led for one. Variation across donors was much larger than the 0.0031 mean difference between expression and SDL, and four donors provide limited evidence about broader population performance.

## Effect of classifier scaling

Standardizing the coordinates supplied to the classifier increased scGPT's mean donor-held-out Macro-F1 from 0.8440 to 0.8823, even though regularization was tuned separately in both conditions. SDL changed only from 0.9220 unscaled to 0.9215 standardized, and expression was already standardized during preprocessing. The result demonstrates that coordinate scaling changes the geometry of L2 regularization and can materially affect downstream comparisons of learned representations.

## Predictive stability versus gene-program stability

Changing dictionary initialization produced small within-donor Macro-F1 standard deviations of 0.0008 to 0.0030, but the learned atoms were less stable. Across aligned fits, mean matched absolute cosine similarity was 0.606, top-20-gene Jaccard overlap was 0.344, and sign-aligned code correlation was 0.572. Similar classification scores therefore coexisted with substantial changes in which genes received the largest weights. Individual atoms should not be called reproducible biological programs without independent validation.

## Numerical and optimization diagnostics

Across 48 donor-study dictionary fits, fixed-dictionary coding KKT residuals were at most 1.1e-6 and the smallest observed Gram eigenvalue was approximately 0.00488. These findings support accurate and conditionally unique sparse encodings. Projected dictionary-gradient norms remained between 1.90 and 4.06, however, and early stopping occurred after two to seven epochs. The coding subproblem was numerically accurate even though the jointly learned dictionaries retained measurable first-order residuals.

## Reproducibility and research practice

The repository provides a workflow notebook, an installable Python package, resource-placement instructions, raw-count and split manifests, frozen scGPT embeddings, frozen downstream models, and saved prediction artifacts. Cell IDs and provenance hashes are checked, and the default reproduction profile reruns validation selection, model freezing, test scoring, and the donor study. Report results are computed from supplied inputs rather than copied from archived figures.

## Limitations and responsible interpretation

All four donors came from one study, rare cell types were excluded, and the original cell split included donors on both sides of the split. Earlier results informed the later donor-study representation settings. The scGPT result depends on a small custom checkpoint, missing panel genes, a different input transformation, and unaudited possible pretraining overlap. The study supports SDL as a compact predictive representation, but it does not show that SDL outperforms expression or that its atoms are validated biological programs.

## Authors and repository

- Authors: Jonathan Ma, Sijia Zhu, Jiatong Gao, and Yunwei Chai
- Course: EN.553.740 Machine Learning 1, Johns Hopkins University
- Repository: [JonathanMa03/gene-complexity](https://github.com/JonathanMa03/gene-complexity)
