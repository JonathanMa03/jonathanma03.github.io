---
title: Digital Professor - Course-Aware Adaptive Tutoring and Assessment
category: Research
enabled: true
sourceUrl: /projects
---

# Digital Professor

## Project purpose and short answer

Digital Professor is a completed course-aware tutoring and assessment prototype developed by Ovunc Eker, Jonathan Ma, Zixiang Song, and Yining Li with Entagile. It uses assigned course readings and a student's own work to decide which grounded question or hint should come next. Students can type, submit handwritten work, or explain their reasoning through an optional video avatar. Adaptive quizzes provide feedback and help instructors identify topics that may need another example. The project has development-test evidence, but student learning gains remain unmeasured.

## Jonathan Ma's contributions

Jonathan integrated the initial application and developed student-input workflows, handwriting confirmation, adaptive assessment, and shared class activities. His work connected typed and uploaded student attempts to the tutoring workflow, required students to verify uncertain transcription before evaluation, implemented adaptive quiz behavior and instructor-facing activity summaries, and supported the end-to-end demonstration. The broader team divided course mapping, retrieval checks, tutoring decisions, and avatar integration across collaborators.

## Course grounding and provenance

An instructor supplies one syllabus plus lecture notes or an assigned textbook. CourseContext maps units, concepts, and prerequisites, while retrieved passages provide the actual rules and explanations. Each passage retains document version, page, and line-range provenance. Local keyword retrieval can emphasize the current concept and its prerequisites, and an optional semantic-search package retrieves similar meanings. A separate checker can determine whether a passage actually states the needed rule.

## Student Evidence and tutoring decisions

Students can begin with text or equations and later attach handwritten work. With an image-capable model, the system stores the original image and asks the student to confirm its transcription, resolving ambiguities such as a 2 versus a 3 before evaluation. Confirmed work and links to earlier attempts form a Student Evidence record. The tutoring engine uses that evolving record to choose a conceptual question, targeted hint, error check, or intermediate reasoning prompt rather than simply supplying an answer.

## Mathematical answer checking

For supported derivative problems, the system can compute a derivative independently and compare it with the student's proposed result. For example, if a student differentiates the outer function in sin(x cubed) but omits the chain-rule factor, the comparison identifies a mismatch. The tutor can then ask the student to explain the inner derivative, helping distinguish a procedural slip from a conceptual misunderstanding. Course passages still determine the convention and explanation presented to the student.

## Adaptive quiz behavior

The assessment system supports multiple-choice, true-or-false, and open-ended questions organized by concept. Students can make up to three attempts per question, with one final result recorded. After a response, the system combines score, response time, self-reported difficulty, topic coverage, and available questions to select a target difficulty and favor less-tested concepts. Unsupported syllabus topics are flagged rather than silently used. A quiz may end before 20 questions if no eligible items remain.

## Open-response grading limits

The local default grader checks required terms and may reject a correct paraphrase. An optional model can compare a response against a scoring guide, but this does not eliminate ambiguity or guarantee fair grading. Transcription can lose a minus sign, and a well-sourced question can still be vague. Instructors should review representative generated questions, difficulty assignments, transcriptions, and feedback before classroom or high-stakes use.

## Professor mode and class activities

An instructor can enable professor mode and share an activity through a link or QR code. Each browser receives an anonymous activity identifier, and students can rejoin. The instructor sees attendance and topic scores ordered from lowest upward. Each participant contributes one average per topic so students who answer more questions do not receive extra weight. A broader course summary includes quizzes in progress and treats a single correct answer as insufficient evidence of consistent performance.

## Avatar and oral interaction

Optional Tavus integration supports spoken tutoring and quiz interaction through a video avatar. The design aims to give students practice explaining their thinking aloud and could support oral follow-up questions at scale. The avatar is a delivery interface rather than a human instructor, and the report treats its proposed communication and grading benefits as future goals rather than established outcomes. It requires a separate deployment connected to the tutoring server.

## Calculus I course-map demonstration

In the Calculus I demonstration, the system organized the syllabus into six units and 32 concepts and logged at least 50 assumptions for possible review. This shows that the course-preparation pipeline can produce a structured map, not that the map is automatically correct. An instructor must still inspect uncertain assumptions, concept relationships, prerequisites, source coverage, and generated question banks.

## Passage-support evaluation

The optional passage-support checker was evaluated on 28 labeled examples. It correctly decided whether a passage supported a rule in 25 cases, accepted no unsuitable passages, and missed three suitable passages. By comparison, rules alone made 18 correct decisions, accepted eight unsuitable passages, and missed two suitable passages. This development check supports the value of the checker for source gating, but it is small and does not measure tutoring accuracy or learning outcomes.

## Activity test and reproducibility

An automated class-activity test simulated two participants joining, rejoining, and answering a question; both scores appeared in the topic average, while a separate activity remained empty. The repository provides a pinned revision, Python environment instructions, sample course PDFs, a keyword-only local mode, and pytest commands for repeating the activity check without an API key. Provider-backed question generation and the optional avatar require separate credentials and may incur usage costs.

## Current integration gaps

The web quiz does not yet use earlier tutoring-chat messages when choosing questions. It records a suggested follow-up focus, but the tutor does not act on it automatically. The local demo opened a source passage correctly, while the optional search package returned a relative link that failed a validator expecting a complete address. These components need a common source-location format. Instructor-controlled enrollment, grade permissions, retention policies, concurrent-use cost, and wait time also remain unresolved.

## Limitations and responsible interpretation

The project has not yet measured whether students learn more, retain knowledge longer, or explain reasoning more clearly. The passage test and automated activity test are development checks rather than classroom-effectiveness studies. A future pilot should use comparable pre- and post-tutoring questions, an unfamiliar unaided transfer problem, independent review of hint accuracy and answer leakage, verified enrollment, instructor-controlled grades, privacy rules, and simultaneous-use measurements. Testing another discipline would assess transfer beyond Calculus I.

## Team and repository

Ovunc Eker developed course mapping, document processing, instructor review, and question-to-concept linking. Jonathan Ma integrated the initial application and developed student input, handwriting confirmation, adaptive assessment, and class activities. Zixiang Song developed course search, passage-support checks, and tutoring-decision logic. Yining Li integrated Tavus, designed avatar options, and compared study tools. Repository: [digital-professor-lab/digital-professor](https://github.com/digital-professor-lab/digital-professor).
