---
name: prepare
description: Prepare a resume and application text ready to send, from the LaTeX resumes in cv/rover/. Use when the user shares a job post, asks to tailor or edit a resume or CV, or needs a cover letter, recruiter email, or answers for an application form.
---

# Prepare

Private inputs live in the gitignored `cv/rover/`:

- `CV-FEEDBACK.md`: CV checker notes (figures in bullets, results over duties).
- `full/Sherif-Hoti-CV.tex`: the main CV, the base for every tailored copy.

## Steps

### 1. Read the post

Get the full job text. Many boards render with JavaScript, so read them in Orca's browser, which runs the page and uses the user's signed-in profile (LinkedIn included):

```sh
orca tab create --url '<job url>'      # prints the page id
orca wait --timeout 8000
orca eval --expression 'document.body.innerText'
orca tab close --page <page id>
```

Greenhouse also has a JSON API that lists the form questions: `https://boards-api.greenhouse.io/v1/boards/<board>/jobs/<id>?questions=true`.

Only read pages. Applying, messaging and filling in forms stay with the user. If nothing works, ask the user to paste the text. Done when you have the requirements list.

### 2. Fit check against the CVs

For keyword scoring and ATS parsing detail, use `resume-ats-optimizer` and `tech-resume-optimizer`. Their bullet formulas and action-verb lists give way to the voice pass and what the CVs show.

The CVs are the record of what the user has done. Build a table of every required and nice-to-have keyword: **have** (it appears in the main CV or a tailored copy in `cv/rover/*/`, note where), **never used** (per memory), or **unknown**. Ask about all unknowns in one numbered list. Done when every unknown has an answer.

A resume claims only what a CV already shows or the user just confirmed. For a never-used requirement, leave it out and let the summary carry the fit.

### 3. Tailor

Copy the main CV to `cv/rover/<company-slug>/Sherif-Hoti-CV.tex` and edit the copy. Use the post's exact keyword spelling, and write acronyms both ways once (Amazon Web Services (AWS)). Cut bullets the role does not care about. Target one page.

Apply `CV-FEEDBACK.md`: bullets say what changed, and carry figures only when the user confirmed them.

### 4. Voice pass

Run the `humanizer` skill over all changed resume and application text. On top of it, the user's own rules:

- Plain verbs: built, wrote, set up, moved, made faster, fixed.
- One idea per bullet, ending on the fact, with no purpose tail.
- Punctuation guardrail: zero semicolons, zero em or en dashes, even where humanizer would allow one.

Done when a reread of the whole changed text finds no humanizer pattern and no guardrail item.

### 5. Build and check

```sh
cd cv/rover/<company-slug>
"$(mise -C <repo root> which tectonic)" -X compile Sherif-Hoti-CV.tex
pdfinfo Sherif-Hoti-CV.pdf | grep Pages
pdffonts Sherif-Hoti-CV.pdf | grep -c 'Type 3'      # must print 0
pdftotext Sherif-Hoti-CV.pdf - | grep -ci '<top keyword>'
```

LaTeX setup:

- The main CV uses fontspec with IBM Plex Sans (body) and IBM Plex Mono (name and section titles) to match the website. The font files sit in `cv/rover/fonts/` and every CV loads them with `Path=../fonts/`, so a tailored copy in `cv/rover/<company-slug>/` finds them too. fontspec needs the XeTeX engine, so CVs build with Tectonic, pinned in the repo `mise.toml` (cv/ sits in the main checkout, so point mise at a checkout that has it). Tectonic downloads the LaTeX packages it needs on first use. Older tailored copies still build with pdflatex in Computer Modern.
- Dollar signs are `{\char36}`.
- Fix bad line breaks with `\hyphenation{...}` or `\mbox{...}`.

Done when the build succeeds, pages and Type 3 count are as expected, and the keywords extract as text. Give the user the PDF path to review. Rebuild after every edit.
## Application text

Cover letters, recruiter emails, form answers and "about you" fields follow the voice pass and claim only what the CVs show. Keep them short. When a form asks for a list of skills, give one comma-separated line built from the post's keywords that the CVs show. A cover letter that needs a PDF goes next to the resume as `Sherif-Hoti-Cover-Letter.tex`.

## Main CV and website

When the change belongs on the main CV, edit `full/Sherif-Hoti-CV.tex`, build it, copy the PDF to `public/Sherif-Hoti-CV.pdf`, and mirror the text in `src/pages/index.md` and `src/consts.ts` (`SITE_DESCRIPTION`, `knowsAbout`). Email and phone appear in the CV PDF only, never in site HTML or markdown. Commit and push only when the user asks.
