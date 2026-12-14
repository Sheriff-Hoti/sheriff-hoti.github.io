# ATS reference

Applicant tracking systems parse the PDF into fields and rank it by keyword match. Use this file in step 2 to score the fit and in step 5 to check the built PDF. The voice pass and `CV-FEEDBACK.md` still decide how bullets read.

## Keyword match score

1. Pull every keyword from the post into the step 2 table, in three kinds:
   - Hard skills: languages, frameworks, tools, cloud services, methods (Agile, CI/CD).
   - Soft skills the post names: mentoring, stakeholder communication, ownership.
   - Domain terms: B2B, SaaS, healthtech, payments.
2. Mark each one required or nice-to-have, as the post words it. Terms that only appear in the company blurb, outside the requirements, go in the table but not in the score.
   - An alternative ("Java or Kotlin") is one keyword, matched when the CV shows either.
   - A grouped item ("AWS (Lambda, S3)") is one keyword per listed item, so Lambda and S3 each count and AWS does not count on its own.
   - A phrase that joins two skills ("prompt engineering and evaluation", "PostgreSQL with pgvector") is two keywords.
   - A mindset, practice or kind of experience ("ownership mindset", "secure coding", "shipping AI features to production") goes in the table but not in the score. The summary or a bullet carries it only where a CV already says it.
3. For each keyword, check the CV for the post's exact spelling. A near match (the post says "Postgres" and the CV says "PostgreSQL", or "risk management" against "risk mitigation") counts as missing until the tailored copy uses the post's form. Note where it appears: summary, a bullet, or Skills.

   Swap in the post's spelling only when it means the same thing as the CV's. "Postgres" for "PostgreSQL" is fine. "Mentored juniors" for "helped teammates", "event-driven architecture" for "BullMQ queues", or "built" for "worked on" is a new claim, so the keyword stays missing until the user confirms it.
4. Score it:

   ```
   match score = matched required keywords / total required keywords × 100
   ```

   Score the main CV before tailoring and the tailored copy after. Report both to the user with the list of required keywords still missing and why (never used, or unknown and waiting on an answer).

Raise the score only with keywords the main CV shows or the user confirmed. A missing keyword the user never used stays missing.

Place each matched keyword where it is true: in the summary when it is central to the role, in Skills always, and in the bullet that shows the work. One mention in Skills plus one in context is enough. Tools the memory marks as Skills only (lightly used AWS services) never go in a bullet, and the page count from step 3 wins over a higher score.

## Skills section

Group skills by category, one line per category, the way the main CV does (Programming Languages, Frontend, Backend, Databases, Cloud & IaC, CI/CD & DevOps, Testing, AI). Within a line, put the post's keywords first. Drop a category line the role has no use for when space is short.

List only technologies the user can discuss in depth in an interview. A tool used once in a tutorial does not belong. Tools the memory marks as Skills only count as known well enough to list.

Leave these out of Skills:

- Office software and operating systems, unless the post asks for them.
- Outdated tech, unless the post asks for it.
- Skill bars, ratings or any level label next to a skill.
- Every technology the user has touched once.

## Compatibility checklist

Run this against the built PDF in step 5:

- The PDF is text, not an image. `pdftotext` returns the full content and the top keywords grep out.
- Section headers are the standard names: Summary, Work Experience, Skills, Education, Languages.
- Name, email, phone, city, LinkedIn and GitHub sit in the page body at the top, not in a LaTeX header or footer.
- Every date uses the same format as the main CV (`Nov 2026`, `Sep 2017 - Jun 2020`).
- One column of text for the body, with plain bullets. No text inside images, boxes or charts.
- The file name stays `Sherif-Hoti-CV.pdf`.

## Failure patterns

| Pattern | What it looks like | Fix |
|---|---|---|
| Creative layout | Two-column body, skill bars, text in coloured boxes | Single column, text skills list, plain bullets |
| Unusual headers | "My Journey", "What I Bring", "Toolbox" | The standard headers above |
| Paraphrased keywords | Post says "Python, SQL, data visualization", CV says "scripting, databases, charts" | The post's exact terms, where the CV backs them |
| Keyword stuffing | "TypeScript, TypeScript development, advanced TypeScript" | Each skill once in Skills, then once in a bullet that shows it |
