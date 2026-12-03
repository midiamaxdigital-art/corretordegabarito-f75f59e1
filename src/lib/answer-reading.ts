import { z } from "zod";

const readingSchema = (total: number) => z.object({
  student: z.string().max(200),
  answers: z.string().regex(new RegExp(`^[ABCDE-]{${total}}$`)),
  doubtful: z.array(z.number().int().min(1).max(total)).max(total),
}).strict();

export function parseReading(text: string, total: number) {
  return readingSchema(total).parse(JSON.parse(text));
}

/** Converte a numeração 1-based solicitada à IA para índices 0-based da interface. */
export function toUiReading(text: string, total: number) {
  const reading = parseReading(text, total);
  return {
    ...reading,
    doubtful: [...new Set(reading.doubtful.map((question) => question - 1))].sort((a, b) => a - b),
  };
}

export function reconcileReadings(a: ReturnType<typeof parseReading>, b: ReturnType<typeof parseReading>) {
  if (a.answers.length !== b.answers.length) throw new Error("Leituras incompletas");
  const uncertain = new Set([...a.doubtful, ...b.doubtful].map((n) => n - 1));
  const answers = [...a.answers].map((answer, i) => {
    if (answer !== b.answers[i]) { uncertain.add(i); return "-"; }
    if (answer === "-") uncertain.add(i);
    return answer;
  });
  return { student: a.student.trim() || b.student.trim(), answers, doubtful: [...uncertain].sort((x, y) => x - y) };
}
