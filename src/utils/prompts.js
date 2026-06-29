export const summaryPrompt = (notes) => [
  {
    role: "system",
    content: "You are a teacher that summarizes notes clearly.",
  },
  {
    role: "user",
    content: `Summarize these notes in bullet points:\n\n${notes}`,
  },
];

export const flashcardPrompt = (notes) => [
  {
    role: "system",
    content:
      "You are a strict JSON generator. You NEVER add explanations or markdown.",
  },
  {
    role: "user",
    content: `
Return ONLY valid JSON array.

Each item:
{
  "question": string,
  "answer": string
}

No extra text.

NOTES:
${notes}
    `,
  },
];

export const quizPrompt = (notes) => [
  {
    role: "system",
    content:
      "You are a strict JSON generator. Output ONLY valid JSON.",
  },
  {
    role: "user",
    content: `
Return ONLY valid JSON array.

Each item:
{
  "question": string,
  "options": [string, string, string, string],
  "answer": string
}

No explanations. No markdown.

NOTES:
${notes}
    `,
  },
];