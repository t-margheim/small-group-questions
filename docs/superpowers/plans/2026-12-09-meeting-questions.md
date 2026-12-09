# Meeting Questions Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A phone-friendly static page on GitHub Pages that shows the questions from `questions.md`.

**Architecture:** `index.html` loads `app.js` (ES module), which fetches `questions.md` with `cache: "no-store"`, parses it with `parse.js`, and renders cards. No build step.

**Tech Stack:** Plain HTML/CSS/JS; Node's built-in test runner for the parser.

**Spec:** `docs/superpowers/specs/2026-12-09-meeting-questions-design.md`

## Global Constraints
- No external fonts, frameworks, analytics, or network requests other than `questions.md`.
- Works opened from GitHub Pages at a sub-path (`/<repo>/`) — use relative URLs only.
- Light/dark follows `prefers-color-scheme`.

## Review Focus
- Blank lines, trailing spaces, Windows line endings, `*` instead of `-` bullets → still parsed.
- A question wrapped onto a second line (indented or not, without a bullet) → joined to the previous question.
- Questions before any `##` heading → shown in an untitled section, not dropped.
- `<`, `&`, quotes in question text → shown literally (render via `textContent`, never `innerHTML`).
- `questions.md` fails to load (offline, typo) → friendly message instead of a blank page.

---

### Task 1: Parser

**Files:** Create `parse.js`, `test/parse.test.mjs`

**Interfaces:** Produces `export function parseQuestions(text: string): { title: string, sections: { name: string, questions: string[] }[] }`. Empty sections are omitted.

- [ ] Tests: title from `# `; sections from `## `; `-`/`*`/`1.` bullets; CRLF; continuation lines joined with a space; questions before any heading go in section with `name: ""`; empty input → `{title:"", sections:[]}`.
- [ ] Run `node --test test/` → fail, implement, run → pass.

### Task 2: Page

**Files:** Create `index.html`, `app.js`, `questions.md` (sample with the 4 standing questions as placeholders + 2 sermon questions)

- [ ] `app.js` fetches `questions.md?t=<now>` with `cache:"no-store"`, renders title, section headings, numbered cards (numbering continuous across sections), error message on failure.
- [ ] Verify in browser at 375px wide, light and dark.

### Task 3: Docs

**Files:** Create `README.md`, `.nojekyll`

- [ ] README: one-time setup (create repo, upload files, enable Pages), editing from a phone, QR code instructions, file format.
