import type { DialogueLine } from '../../../../types/lesson'
import type { VocabItem, WordClass } from '../../../../types/vocab'
import type { FillBlankExercise, MultipleChoiceExercise } from '../../../../types/exercise'

/** Dựng các hàm nhập liệu gọn cho một bài giao tiếp (id bài vd "DL-L1"). */
export function dailyHelpers(L: string) {
  /** Dòng hội thoại. speaker = '' để làm dòng mô tả bối cảnh (chữ nghiêng, căn giữa; chỉ cần traditional/vietnamese). */
  function line(speaker: string, traditional: string, simplified: string, pinyin: string, vietnamese: string): DialogueLine {
    return { speaker, traditional, simplified, pinyin, vietnamese }
  }

  /** Từ vựng. id = `${L}-001`…; tất cả thuộc nhóm vocab1. */
  function word(
    n: number,
    traditional: string,
    simplified: string,
    pinyin: string,
    wordClass: WordClass[],
    meaningVi: string,
    meaningEn: string,
    example: { traditional: string; simplified: string; pinyin?: string; vietnamese: string },
    tags: string[] = []
  ): VocabItem {
    return {
      id: `${L}-${String(n).padStart(3, '0')}`,
      lessonId: L,
      order: n,
      group: 'vocab1',
      traditional,
      simplified,
      pinyin,
      wordClass,
      meaningVi,
      meaningEn,
      examples: [example],
      tags
    }
  }

  /** Bài điền chỗ trống gắn với một mẫu câu (gid = id GrammarPoint). Câu trả lời mở: acceptedAnswers là đáp án mẫu. */
  function ex(gid: string, i: number, prompt: string, textWithBlanks: string, answers: string[]): FillBlankExercise {
    return {
      id: `${gid}-EX${i}`,
      lessonId: L,
      section: 'textbook-practice',
      type: 'fill-blank',
      prompt,
      textWithBlanks,
      blanks: [{ index: 0, acceptedAnswers: answers }],
      targetPattern: gid
    }
  }

  /** Trắc nghiệm (mục 'fill-bank' = "Điền từ"). options theo thứ tự a, b, c…; correct là chữ cái đáp án đúng. */
  function mc(i: number, question: string, options: string[], correct: string, explanationVi: string): MultipleChoiceExercise {
    return {
      id: `${L}-WB-mc-${i}`,
      lessonId: L,
      section: 'fill-bank',
      type: 'multiple-choice',
      question,
      options: options.map((text, k) => ({ id: String.fromCharCode(97 + k), text })),
      correctOptionId: correct,
      explanationVi
    }
  }

  return { line, word, ex, mc }
}
