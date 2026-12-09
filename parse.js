// Turns the simple questions.md format into { title, sections: [{ name, questions }] }.
//   # Title            -> page title
//   ## Section name    -> starts a section
//   - Question         -> a question (also *, 1., 1))
//   other text lines   -> continue the previous question (for long, wrapped questions)
export function parseQuestions(text) {
  const result = { title: "", sections: [] };
  let section = null;
  let lastQuestionIndex = -1;

  const currentSection = () => {
    if (!section) {
      section = { name: "", questions: [] };
      result.sections.push(section);
    }
    return section;
  };

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    let m;
    if ((m = line.match(/^##\s+(.*)$/))) {
      section = { name: m[1].trim(), questions: [] };
      result.sections.push(section);
      lastQuestionIndex = -1;
    } else if ((m = line.match(/^#\s+(.*)$/))) {
      result.title = m[1].trim();
    } else if ((m = line.match(/^(?:[-*]|\d+[.)])\s+(.*)$/))) {
      const s = currentSection();
      s.questions.push(m[1].trim());
      lastQuestionIndex = s.questions.length - 1;
    } else if (section && lastQuestionIndex >= 0) {
      section.questions[lastQuestionIndex] += " " + line;
    } else {
      // Plain text with no bullet before it: treat it as a question of its own.
      const s = currentSection();
      s.questions.push(line);
      lastQuestionIndex = s.questions.length - 1;
    }
  }

  result.sections = result.sections.filter((s) => s.questions.length > 0);
  return result;
}
