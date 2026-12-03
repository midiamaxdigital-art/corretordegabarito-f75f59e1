import { describe, expect, it } from "vitest";
import { parseReading, reconcileReadings, toUiReading } from "./answer-reading";

describe("leitura e conferência de gabaritos", () => {
  it("rejeita respostas incompletas", () => {
    expect(() => parseReading('{"student":"Ana","answers":"AB","doubtful":[]}', 3)).toThrow();
  });
  it("rejeita letras inválidas e propriedades extras", () => {
    expect(() => parseReading('{"student":"Ana","answers":"AZ","doubtful":[]}', 2)).toThrow();
    expect(() => parseReading('{"student":"Ana","answers":"AB","doubtful":[],"extra":true}', 2)).toThrow();
  });
  it("rejeita números de questões duvidosas fora do intervalo", () => {
    expect(() => parseReading('{"student":"Ana","answers":"AB","doubtful":[0]}', 2)).toThrow();
    expect(() => parseReading('{"student":"Ana","answers":"AB","doubtful":[3]}', 2)).toThrow();
  });
  it("converte questões duvidosas de 1-based para 0-based sem duplicatas", () => {
    const result = toUiReading('{"student":"Ana","answers":"ABCDE","doubtful":[1,3,3,5]}', 5);
    expect(result.doubtful).toEqual([0, 2, 4]);
  });
  it("rejeita JSON inválido", () => {
    expect(() => parseReading("não é json", 1)).toThrow();
  });
  it("não escolhe uma alternativa quando as leituras discordam", () => {
    const r = reconcileReadings({ student: "Ana", answers: "ABC", doubtful: [] }, { student: "Ana", answers: "ADC", doubtful: [] });
    expect(r.answers).toEqual(["A", "-", "C"]);
    expect(r.doubtful).toEqual([1]);
  });
  it("exige conferência de marcas incertas mesmo com leituras iguais", () => {
    expect(reconcileReadings({ student: "", answers: "AB-", doubtful: [1] }, { student: "Ana", answers: "AB-", doubtful: [2] }).doubtful).toEqual([0, 1, 2]);
  });
  it("aceita exatamente 20 respostas", () => {
    const a = parseReading(JSON.stringify({ student: "Ana", answers: "ABCDE".repeat(4), doubtful: [] }), 20);
    expect(reconcileReadings(a, a).answers).toHaveLength(20);
  });
});
