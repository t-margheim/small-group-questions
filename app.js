import { parseQuestions } from "./parse.js";

const titleEl = document.getElementById("title");
const container = document.getElementById("questions");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text; // never innerHTML: question text is shown literally
  return node;
}

function showMessage(text) {
  container.replaceChildren(el("p", "status", text));
}

async function load() {
  let text;
  try {
    // The timestamp and no-store make sure phones always get the latest questions.
    const res = await fetch(`questions.md?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(res.status);
    text = await res.text();
  } catch {
    showMessage("Couldn't load the questions. Check your internet connection and refresh.");
    return;
  }

  const { title, sections } = parseQuestions(text);
  if (title) {
    titleEl.textContent = title;
    document.title = title;
  }
  if (sections.length === 0) {
    showMessage("No questions yet. Check back soon!");
    return;
  }

  let n = 0;
  const parts = sections.map((section) => {
    const frag = document.createDocumentFragment();
    if (section.name) frag.append(el("h2", "", section.name));
    const list = el("ol");
    for (const q of section.questions) {
      const item = el("li");
      item.append(el("span", "num", `${++n}`), el("span", "", q));
      list.append(item);
    }
    frag.append(list);
    return frag;
  });
  container.replaceChildren(...parts);
}

load();
