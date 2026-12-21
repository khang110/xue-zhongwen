export type ExerciseSection =
  | 'textbook-practice' // 練習 đi kèm 1 điểm ngữ pháp trong textbook
  | 'listening' // workbook I. Listening and Response
  | 'pairs' // workbook II. Creating Pairs
  | 'fill-write' // workbook III. Fill in the Blanks and Write Out Chinese Characters
  | 'fill-bank' // workbook IV. Fill in the Blanks with Proper Words
  | 'reading' // workbook V. Reading Comprehension
  | 'dialogue' // workbook VI. Dialogue Completion
  | 'composition' // workbook VII. Composition

export interface BaseExercise {
  id: string
  lessonId: string
  section: ExerciseSection
  prompt?: string
  /** nhãn số thứ tự đúng như sách (vd "A1", "B3"); không có thì dùng số thứ tự trong mục */
  numberLabel?: string
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple-choice'
  question: string
  /** mã track trong sách, vd "01-1" - sách không có file audio thật nên chỉ hiển thị tham khảo */
  audioTrack?: string
  options: { id: string; text: string }[]
  correctOptionId: string
  explanationVi?: string
}

export interface FillBlankExercise extends BaseExercise {
  type: 'fill-blank'
  /** dùng ___ để đánh dấu chỗ trống, có thể có nhiều chỗ trống */
  textWithBlanks: string
  blanks: { index: number; acceptedAnswers: string[] }[]
  /** cho "Fill in the Blanks with Proper Words" - ngân hàng từ cho trước */
  wordBank?: string[]
  /** id của GrammarPoint bắt buộc dùng (cho bài luyện điền pattern / Dialogue Completion) */
  targetPattern?: string
}

export interface MatchingExercise extends BaseExercise {
  type: 'matching'
  pairs: { left: string; right: string }[]
}

export interface DialogueCompletionExercise extends BaseExercise {
  type: 'dialogue-completion'
  turns: { speaker: 'A' | 'B'; text: string; isBlank: boolean }[]
  /** id của GrammarPoint bắt buộc dùng trong câu trả lời */
  requiredPattern: string
  sampleAnswer: string
}

export interface CompositionExercise extends BaseExercise {
  type: 'composition'
  topicVi: string
  /** hình tài liệu đi kèm đề (vd áp phích), đường dẫn tĩnh dưới /public */
  imageSrc?: string
  /** id của các VocabItem gợi ý dùng trong bài viết */
  requiredWords: string[]
  /** id của các GrammarPoint gợi ý dùng trong bài viết */
  requiredPatterns: string[]
  minLength: number
  maxLength: number
}

/** workbook I. Listening and Response - 1 object cho mỗi track audio (Phần A hoặc Phần B) */
export interface ListeningExercise extends BaseExercise {
  type: 'listening'
  section: 'listening'
  /** mã track trong sách, vd "01-1" */
  audioTrack: string
  /** đường dẫn phục vụ tĩnh, vd "/audio/workbook/01-1.mp3" */
  audioSrc: string
  format: 'multiple-choice' | 'true-false'
  /** toàn bộ lời thoại của track, hiện sau khi bấm Kiểm tra */
  transcript: string
  items: {
    id: string
    /** dòng 問題 (trắc nghiệm), câu dẫn (dialogue completion) hoặc mệnh đề (đúng/sai) */
    question: string
    /** chỉ dạng 'multiple-choice': các lựa chọn A/B/C */
    options?: { id: string; text: string }[]
    /** 'multiple-choice': id lựa chọn đúng; 'true-false': 'O' | 'X' */
    answer: string
  }[]
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | MatchingExercise
  | DialogueCompletionExercise
  | CompositionExercise
  | ListeningExercise
