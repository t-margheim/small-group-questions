# Meeting Questions Page — Design

## Why
Small group (~10 people) meets at the host's house a couple of times a month. Each person
responds to questions. Today they're on a looping TV slideshow, which people block and which
makes everyone wait for the slide they want. Goal: everyone sees all the questions on their own
phone, instantly, no install.

## Goals
- Open from a QR code / short link on any phone, no install, no login.
- Easy to read: large text, works in a dim room, scrolls on one page.
- Host updates the sermon questions from any browser in a minute or two.
- Free.

## Non-goals / anti-goals
- No accounts, responses, voting, or tracking of any kind.
- Nothing that depends on the host's computer being on (guest Wi-Fi usually blocks reaching it).
- No build tools or moving parts that could break before a meeting.

## Approaches considered
- **Static page on GitHub Pages reading a text file (chosen).** Free, reliable, updates ~1 min after saving.
- Google Doc as the source: familiar editing, but publish-to-web delays updates by minutes and depends on Google.
- Built-in password-protected edit page: nicest editing, but needs a free database service, more to break.

## Design
- A public GitHub repo, published with GitHub Pages (free tier requires the repo to be public,
  so the questions are viewable by anyone with the link — acceptable for this content).
- `questions.md` — the only file the host edits. Simple format:
  - `# Title` line (e.g. meeting date) shown at the top.
  - `## Section name` headings, each followed by `- question` lines.
  - The four standing questions live in their own section in the same file.
- `index.html` — one self-contained page (no frameworks) that fetches `questions.md`, bypassing
  the browser cache, and renders it: numbered, large-type cards grouped by section. Sermon
  questions appear first, standing questions after (builder's call; easy to reorder in the file,
  since sections render in file order).
- Light/dark follows the phone's setting.
- A `README.md` with step-by-step instructions for editing questions on GitHub from a phone,
  and how to make the QR code for the page link.

## Left to the builder
Exact styling, fonts (system fonts, no external loads), and setup steps for the repo/Pages.
