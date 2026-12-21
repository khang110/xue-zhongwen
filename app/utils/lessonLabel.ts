import type { BookId } from '../../types/lesson'

/** Quyển của bài; bài không ghi `book` thuộc quyển 3. */
export function bookOf(lesson: { book?: BookId }): BookId {
  return lesson.book ?? 'B3'
}

/** Nhãn hiển thị: "Bài 5" (quyển 3) hoặc "Q4 · Bài 5" (quyển 4). */
export function lessonLabel(lesson: { number: number; book?: BookId }): string {
  const book = bookOf(lesson)
  if (book === 'B3') return `Bài ${lesson.number}`
  return book === 'B4' ? `Q4 · Bài ${lesson.number}` : `Giao tiếp · ${lesson.number}`
}

/** Khoá sắp xếp tăng dần theo quyển rồi theo số bài. */
export function lessonSortKey(lesson: { number: number; book?: BookId }): number {
  const offset = { B3: 0, B4: 100, DL: 200 }[bookOf(lesson)]
  return offset + lesson.number
}
