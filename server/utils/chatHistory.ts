export interface HistoryTurn {
  role: "user" | "model";
  text: string;
}

// Gemini expects alternating user/model turns starting with a user turn.
// The frontend can send consecutive student messages (e.g. after a failed
// request) so merge same-role neighbours and drop any leading model turn.
export function normalizeHistory(messages: unknown[]): HistoryTurn[] {
  const turns: HistoryTurn[] = [];

  for (const raw of messages) {
    const m = raw as { sender?: unknown; text?: unknown } | null;
    if (!m || typeof m.text !== "string" || !m.text.trim()) continue;

    const role: HistoryTurn["role"] = m.sender === "student" ? "user" : "model";
    const last = turns[turns.length - 1];

    if (last && last.role === role) {
      last.text += "\n\n" + m.text;
    } else {
      turns.push({ role, text: m.text });
    }
  }

  while (turns.length && turns[0].role !== "user") turns.shift();
  return turns;
}
