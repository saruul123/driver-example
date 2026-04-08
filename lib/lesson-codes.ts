/** Deterministic djb2-style hash → 4-digit code. Same inputs always produce the same code. */
function hash4(seed: string): string {
  let h = 5381
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0
  }
  return String(Math.abs(h) % 10000).padStart(4, "0")
}

/** 4-digit code the student shows to START a driving lesson. */
export function generateStartCode(lessonId: string): string {
  return hash4(`start:${lessonId}`)
}

/** 4-digit code the student shows to END (finish) a driving lesson. */
export function generateEndCode(lessonId: string): string {
  return hash4(`end:${lessonId}`)
}

/** 4-digit code the student shows for theory/written class attendance. */
export function generateTheoryCode(studentId: string): string {
  return hash4(`theory:${studentId}`)
}
