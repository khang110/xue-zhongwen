import type { ExerciseSection } from '../../types/exercise'

/** Thứ tự 7 mục workbook I–VII đúng như trong sách, không gồm 練習 (textbook-practice). */
export const WORKBOOK_SECTION_ORDER: ExerciseSection[] = [
  'listening',
  'pairs',
  'fill-write',
  'fill-bank',
  'reading',
  'dialogue',
  'composition'
]

export const sectionLabels: Record<ExerciseSection, string> = {
  'textbook-practice': 'Luyện điền ngữ pháp (練習)',
  listening: 'Nghe hiểu',
  pairs: 'Nối từ',
  'fill-write': 'Điền pinyin, viết chữ Hán',
  'fill-bank': 'Điền từ vào đoạn văn',
  reading: 'Đọc hiểu',
  dialogue: 'Hoàn thành hội thoại',
  composition: 'Viết đoạn văn'
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

/** Quyển 4 xếp 完成對話 trước 閱讀理解; các quyển khác thì ngược lại. */
export function workbookSectionOrder(lesson: { book?: string }): ExerciseSection[] {
  if (lesson.book !== 'B4') return WORKBOOK_SECTION_ORDER
  return ['listening', 'pairs', 'fill-write', 'fill-bank', 'dialogue', 'reading', 'composition']
}

/**
 * Các mục workbook thực sự có trong bài, đúng thứ tự sách, kèm số la mã đánh theo vị trí
 * (mỗi bài/quyển có bộ mục khác nhau nên không thể gán cố định số cho từng loại mục).
 */
export function lessonSections(lesson: { book?: string; workbookExercises: { section: ExerciseSection }[] }) {
  return workbookSectionOrder(lesson)
    .filter((section) => lesson.workbookExercises.some((ex) => ex.section === section))
    .map((section, i) => ({ section, heading: `${ROMAN[i] ?? i + 1}. ${sectionLabels[section]}` }))
}

/** Nhãn không số cho mục không thuộc workbook (練習). */
export function sectionHeading(section: ExerciseSection): string {
  return sectionLabels[section]
}
