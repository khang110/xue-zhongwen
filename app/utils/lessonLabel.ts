import type { BookId } from '../../types/lesson'

/** Quyển của bài; bài không ghi `book` thuộc quyển 3. */
export function bookOf(lesson: { book?: BookId }): BookId {
  return lesson.book ?? 'B3'
}

/** Nhãn hiển thị: "Bài 5" (quyển 3) hoặc "Q4 · Bài 5" (quyển 4). */
export function lessonLabel(lesson: { number: number; book?: BookId }): string {
  return bookOf(lesson) === 'B3' ? `Bài ${lesson.number}` : `Q4 · Bài ${lesson.number}`
}

/** Khoá sắp xếp tăng dần theo quyển rồi theo số bài. */
export function lessonSortKey(lesson: { number: number; book?: BookId }): number {
  return (bookOf(lesson) === 'B3' ? 0 : 100) + lesson.number
}
