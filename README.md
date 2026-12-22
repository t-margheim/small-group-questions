# Small Group Questions

A simple page that shows this meeting's questions on everyone's phone.
The questions come from **`questions.md`**, the only file you ever need to edit.

The page is at **https://questions.timothyomargheim.com**. The older
`https://t-margheim.github.io/small-group-questions/` link redirects there, so QR codes printed
with it still work.

## Updating the questions (from your phone or computer)

1. Go to this repository on github.com and tap **`questions.md`**.
2. Tap the **pencil icon** (✏️ "Edit this file"). On a phone you may need the **⋯** menu first.
3. Change the questions, then tap **Commit changes…** → **Commit changes**.
4. Wait about a minute and refresh the page. That's it.

### The format

```
# Small Group — December 14

## From Sunday's Sermon
- First sermon question?
- Second sermon question?

## Every Week
- Standing question one?
- Standing question two?
```

- `# ` (one hash) is the title at the top of the page.
- `## ` (two hashes) starts a section. Sections show in the order they appear in the file.
- `- ` starts each question. Numbers continue across sections so people can say "I'll take number 3."
- A long question can wrap onto the next line without a `-`. It'll be joined to the question above.
- Blank lines don't matter.

## Making the QR code

Open the page's link in **Google Chrome** on a computer, right-click the page, and choose
**Create QR code for this page**, then download and print it. (On a phone, Chrome's share menu
has the same option.) The link never changes, so you only print it once. Put it next to the
guest Wi‑Fi QR code.

## One-time setup (if starting from scratch)

1. Create a **public** repository on GitHub and upload `index.html`, `app.js`, `parse.js`,
   `questions.md`, and `.nojekyll`. (`.nojekyll` is an empty file. It stops GitHub from
   converting `questions.md` into a web page. If it's hard to upload a hidden file, use
   **Add file → Create new file** and name it `.nojekyll`.)
2. In the repository, go to **Settings → Pages**, set **Source** to "Deploy from a branch",
   pick **main** and **/ (root)**, and save.
3. After a minute or two, the page is live at `https://<your-username>.github.io/<repo-name>/`.
4. For a custom domain, first add a DNS `CNAME` record (here, `questions` → `t-margheim.github.io`,
   in Netlify DNS). Then enter the domain in **Settings → Pages → Custom domain**, and tick
   **Enforce HTTPS** once GitHub has issued the certificate. GitHub keeps the domain in the
   `CNAME` file, so don't delete that file.

## For tinkering

- Preview locally: `python3 -m http.server 8417`, then open http://localhost:8417
- Parser tests: `node --test test/*.test.mjs`
