import type { VocabItem } from './vocab'
import type { GrammarPoint } from './grammar'
import type { Exercise } from './exercise'

/** Quyển giáo trình: B3 = 當代中文課程 3, B4 = 當代中文課程 4, DL = Giao tiếp hằng ngày (tình huống đời sống, không thuộc sách) */
export type BookId = 'B3' | 'B4' | 'DL'

export interface LessonMeta {
  /** vd "L1" (quyển 3) hoặc "B4-L1" (quyển 4) */
  id: string
  /** quyển chứa bài này; bỏ trống = quyển 3 (các bài L1–L12 viết trước khi có quyển 4) */
  book?: BookId
  number: number
  titleTraditional: string
  titleSimplified: string
  titlePinyin: string
  /** tên bài gợi nhớ bằng tiếng Việt, do Claude đặt */
  titleVi: string
  status: 'available' | 'coming-soon'
}

export interface DialogueLine {
  speaker: string
  traditional: string
  simplified: string
  pinyin: string
  english?: string
  vietnamese: string
}

export interface ShortReading {
  traditional: string
  simplified: string
  vietnamese: string
}

export interface Phrase {
  /** thuộc 生詞一 (hội thoại) hay 生詞二 (đoản văn); bỏ trống thì hiện chung một danh sách */
  group?: 'vocab1' | 'vocab2'
  phraseTraditional: string
  phraseSimplified: string
  pinyin: string
  meaningVi: string
}

export interface Lesson extends LessonMeta {
  /** mỗi phần tử là 1 đoạn hội thoại (課文 có thể gồm nhiều đoạn) */
  dialogues: DialogueLine[][]
  shortReading?: ShortReading
  phrases?: Phrase[]
  /** toàn bộ 生詞一 + 生詞二 */
  vocab: VocabItem[]
  grammar: GrammarPoint[]
  workbookExercises: Exercise[]
}
