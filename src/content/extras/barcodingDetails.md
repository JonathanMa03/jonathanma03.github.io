---
title: Sub-RPE En Face OCT Texture Heterogeneity and Visual Function Decline in Early Atrophic AMD
category: Research
enabled: true
sourceUrl: /projects
---

# Sub-RPE OCT texture and AMD visual-function decline

## Project purpose and short answer

This exploratory longitudinal project investigates whether baseline sub-retinal-pigment-epithelium (sub-RPE) en face OCT texture heterogeneity outside established persistent hypertransmission defects (HTDs) is associated with later visual-function decline in early atrophic age-related macular degeneration (AMD). Greater high-local-contrast texture was associated with faster subsequent decline across multiple visual outcomes, independent of measured HTD burden. The work does not yet establish a clinically validated biomarker. Repository: [JonathanMa03/barcoding-amd](https://github.com/JonathanMa03/barcoding-amd).

## Study cohort and follow-up

The prospective study included 82 eyes from 82 patients with early atrophic AMD and at least two completed visits. Mean age was 76.7 years with a standard deviation of 7.2, and 36 eyes, or 44 percent, had fundus-autofluorescence-derived geographic atrophy. Baseline mean values were 78.2 BCVA letters, 65.7 LLVA letters, 57.9 Moorfields Acuity Test letters, and 0.25 logRAD. Follow-up counts were 71 eyes at 12 months, 51 at 18 months, and 31 at 24 months.

## OCT imaging and HTD exclusion

Baseline 6-by-6-mm swept-source OCT structural en face images were generated from a slab 64 to 400 micrometers beneath Bruch's membrane. Candidate broad bright HTD regions were identified semi-automatically by manually placing a seed and applying region growing with boundary-contrast criteria. Regions with maximum Feret diameter of at least 250 micrometers were measured and excluded from texture-heterogeneity quantification so the analysis targeted signal variation outside established persistent HTD.

## Texture-feature pipeline

Images were percentile normalized, then multiscale difference-of-Gaussian filtering identified locally bright and dark cores within a central 4-mm-diameter circle. Seven features were calculated: gray-level co-occurrence matrix (GLCM) contrast, entropy, and correlation; high-local-contrast area fraction; bright-core and dark-core area fractions; and spatial organization of the cores measured through GLCM correlation. These features quantify complementary aspects of signal variation rather than treating all bright texture as established HTD.

## Visual-function outcomes

Visual function was measured every six months through the 24-month visit. Outcomes included best-corrected visual acuity (BCVA), low-luminance visual acuity (LLVA), Moorfields Acuity Test (MAT), and Radner reading acuity in logRAD units. Higher letter scores indicate better performance for BCVA, LLVA, and MAT, whereas increasing logRAD indicates worsening reading acuity.

## Statistical analysis

Linear mixed models with random intercepts and slopes estimated the association between each baseline texture feature and annual functional change. Models adjusted for age, gender, race, closest incomplete-RPE-and-outer-retinal-atrophy (iRORA)-to-fovea distance, fundus-autofluorescence geographic-atrophy focality, excluded baseline HTD area within the 4-mm circle, and the interaction between HTD area and time. Multiple-testing control used Benjamini-Hochberg adjustment.

## Main longitudinal result

Each standard-deviation increase in high-local-contrast fraction, corresponding to 9.2 percentage points, was associated with faster decline in all four outcomes: BCVA declined by 2.2 letters per year with a 95 percent confidence interval from -3.8 to -0.6; MAT declined by 2.9 letters per year with an interval from -4.0 to -1.8; LLVA declined by 1.7 letters per year with an interval from -2.9 to -0.4; and logRAD worsened by 0.06 per year with an interval from 0.02 to 0.10. Reported p-values were 0.02, below 0.001 after adjustment, 0.03, and 0.008, respectively.

## Other texture findings

Higher bright-core and dark-core fractions produced similar longitudinal patterns. For MAT, the reported annual changes were -2.9 and -2.7 letters, both with p-values below 0.001. For logRAD, they were +0.06 and +0.05 per year, both with p-values of 0.01. Associations were also reported for LLVA and BCVA, although the bright-core BCVA result was weaker at p=0.07 while the dark-core BCVA result had p=0.02. GLCM-derived features showed comparatively weak associations.

## Cross-sectional result and interpretation

No significant association was found in the baseline cross-sectional texture-function analysis. The signal emerged in subsequent rates of change rather than baseline visual-function differences. Spatial variability in sub-RPE OCT signal may reflect patchy RPE thinning, drusen, pigment heterogeneity, or related structural abnormalities and may provide information beyond established HTD burden when identifying eyes at risk of acuity loss.

## Repository software and related detector work

The repository also contains an interpretable research pipeline for locating and quantifying early atrophy and barcoding patterns in retinal OCT B-scans. It loads HEYEX E2E volumes or PNG/JSON inputs, preprocesses and aligns scans, produces column-level normal, early-atrophy, or barcoding labels, exports interval measurements and overlays, supports manual annotation, and records JSON evidence and experiment history. The selected exploratory detector uses contextual features with Gabor-texture and near-depth evidence. These B-scan detector experiments are related to, but not identical to, the en face texture analysis described in the abstract.

## Limitations and next steps

The findings are exploratory, the sample contains 82 eyes, and follow-up availability declines through 24 months. Association does not establish that texture heterogeneity causes visual decline or that it is ready for clinical decision-making. Planned work includes studying perilesional texture-structure relationships, developing a composite heterogeneity score, testing measurement robustness, and validating external generalizability. The repository likewise identifies its detector as exploratory research software rather than a clinically validated diagnostic system.

## Careful language for Tofu

Tofu may say that greater sub-RPE texture heterogeneity was associated with faster subsequent decline in multiple visual functions after adjustment for measured covariates and HTD burden. Tofu should not say that barcoding or texture heterogeneity has been proven to cause atrophy, that the feature is an approved biomarker, that the pipeline is clinically validated, or that the reported associations have already generalized to an external cohort.
