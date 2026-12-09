import { test } from "node:test";
import assert from "node:assert/strict";
import { parseQuestions } from "../parse.js";

test("empty input", () => {
  assert.deepEqual(parseQuestions(""), { title: "", sections: [] });
});

test("title, sections, and bullet styles", () => {
  const md = [
    "# December 14",
    "",
    "## Sermon: Waiting Well",
    "- First question?",
    "* Second question?",
    "",
    "## Every Week",
    "1. Third question?",
    "2) Fourth question?",
  ].join("\n");
  assert.deepEqual(parseQuestions(md), {
    title: "December 14",
    sections: [
      { name: "Sermon: Waiting Well", questions: ["First question?", "Second question?"] },
      { name: "Every Week", questions: ["Third question?", "Fourth question?"] },
    ],
  });
});

test("Windows line endings and trailing spaces", () => {
  const md = "## A  \r\n- One?  \r\n- Two?\r\n";
  assert.deepEqual(parseQuestions(md).sections, [{ name: "A", questions: ["One?", "Two?"] }]);
});

test("wrapped lines join the previous question", () => {
  const md = "## A\n- This is a long\n  question that wraps\nonto more lines?\n- Next?";
  assert.deepEqual(parseQuestions(md).sections[0].questions, [
    "This is a long question that wraps onto more lines?",
    "Next?",
  ]);
});

test("questions before any heading go in an untitled section", () => {
  const md = "# Title\n- Loose?\n## Named\n- Inside?";
  assert.deepEqual(parseQuestions(md).sections, [
    { name: "", questions: ["Loose?"] },
    { name: "Named", questions: ["Inside?"] },
  ]);
});

test("empty sections are omitted, text kept literally", () => {
  const md = "## Empty\n\n## Real\n- Is <God> & \"faith\" here?";
  assert.deepEqual(parseQuestions(md).sections, [
    { name: "Real", questions: ['Is <God> & "faith" here?'] },
  ]);
});
