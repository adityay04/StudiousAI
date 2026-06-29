export function safeJSONParse(str) {
  try {
    return JSON.parse(str);
  } catch (err) {
    // Try to extract JSON from messy AI output
    const match = str.match(/\[[\s\S]*\]|\{[\s\S]*\}/);

    if (!match) return null;

    try {
      return JSON.parse(match[0]);
    } catch (e) {
      return null;
    }
  }
}