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

Open the link in Orca's browser (the `orca-cli` skill covers its commands). It runs the page's JavaScript and uses the user's signed-in profile. Pass `--page <id>` to every command so parallel sessions never read each other's tab:

```sh
orca tab create --url '<job url>'      # prints the page id
orca wait --page <id> --timeout 8000
orca eval --page <id> --expression 'document.body.innerText'
orca tab close --page <id>
```

Only read pages. Applying, messaging and filling in forms stay with the user.

`orca wait` often times out on pages that loaded fine. The text from `orca eval` decides whether the fetch worked.

When the text is not the job post (an Orca error, a login wall, a captcha, an empty page, a closed or 404 listing), close the tab and stop. Tell the user what you saw and wait for them to fix it or paste the text.

Done when you have the role, company and requirements list.

### 2. Fit check against the CVs

For the keyword match score, the Skills section and the ATS checks on the built PDF, read [`ATS.md`](ATS.md).

The main CV is the record of what the user has done. Build a table of every required and nice-to-have keyword: **have** (it appears in the main CV, note where), **never used** (per memory), or **unknown**. A keyword or phrase that only a tailored copy in `cv/rover/*/` shows is unknown too, and its question names that copy. Ask about all unknowns in one numbered list. Done when every unknown has an answer.

A resume claims only what the main CV already shows or the user just confirmed. For a never-used requirement, leave it out and let the summary carry the fit.

### 3. Tailor

Copy the main CV to `cv/rover/<company-slug>/Sherif-Hoti-CV.tex` and edit the copy. Use the post's exact keyword spelling, and write acronyms both ways once (Amazon Web Services (AWS)). Cut bullets the role does not care about. The main CV sets the length and layout: stay within its page count, and keep its font size, margins and spacing. When cutting, bullets without figures go first, while confirmed figures, the reference letter link and Languages stay.

Apply `CV-FEEDBACK.md`: bullets say what changed, and carry figures only when the user confirmed them.

### 4. Voice pass

Load the `humanizer` skill (Skill tool, not from memory of its rules) and run it over all changed resume and application text. On top of it, the user's own rules:

- Plain verbs: built, wrote, set up, moved, made faster, fixed.
- One idea per bullet, ending on the fact, with no purpose tail.
- Punctuation guardrail: zero semicolons, zero em or en dashes, even where humanizer would allow one.

Done when humanizer was loaded and a reread of the whole changed text finds no humanizer pattern and no guardrail item.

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
- The tailored copy keeps the main CV's preamble: engine, fonts, packages. When the build fails, stop and tell the user the error instead of changing the setup to make it pass.

Done when the build succeeds, `pdffonts` lists the same IBM Plex fonts as the main CV, the page count is at most the main CV's, Type 3 count is 0, and the keywords extract as text. Give the user the PDF path to review. Rebuild after every edit.
## Application text

Cover letters, recruiter emails, form answers and "about you" fields follow the voice pass and claim only what the main CV shows or the user confirmed. Keep them short. When a form asks for a list of skills, give one comma-separated line built from the post's keywords that the main CV shows or the user confirmed. A cover letter that needs a PDF goes next to the resume as `Sherif-Hoti-Cover-Letter.tex`, with the main CV's preamble (Tectonic, IBM Plex fonts) and the step 5 checks. A "why this company" answer needs the user's own reason, so ask for it instead of reusing an older letter.

## Main CV and website

When the change belongs on the main CV, edit `full/Sherif-Hoti-CV.tex`, build it, copy the PDF to `public/Sherif-Hoti-CV.pdf`, and mirror the text in `src/pages/index.md` and `src/consts.ts` (`SITE_DESCRIPTION`, `knowsAbout`). Email and phone appear in the CV PDF only, never in site HTML or markdown. Commit and push only when the user asks.
