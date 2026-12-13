import type { Lesson } from '../../../../types/lesson'
import { lessonB4L1 } from './lesson-01'

function stubLesson(
  number: number,
  titleTraditional: string,
  titleSimplified: string,
  titlePinyin: string,
  titleVi: string
): Lesson {
  return {
    id: `B4-L${number}`,
    book: 'B4',
    number,
    titleTraditional,
    titleSimplified,
    titlePinyin,
    titleVi,
    status: 'coming-soon',
    dialogues: [],
    vocab: [],
    grammar: [],
    workbookExercises: []
  }
}

/** 當代中文課程 4 — bài chưa viết là stub 'coming-soon'; thay stub bằng file lesson-NN.ts khi làm xong. */
export const book4Lessons: Lesson[] = [
  lessonB4L1,
  stubLesson(2, '眼睛、耳朵的饗宴', '眼睛、耳朵的飨宴', 'Yǎnjīng, ěrduǒ de xiǎngyàn', 'Bữa tiệc cho mắt và tai'),
  stubLesson(3, '雲端科技', '云端科技', 'Yúnduān kējì', 'Công nghệ đám mây'),
  stubLesson(4, '床該擺哪裡？', '床该摆哪里？', 'Chuáng gāi bǎi nǎlǐ?', 'Giường nên đặt ở đâu?'),
  stubLesson(5, '有夢最美', '有梦最美', 'Yǒu mèng zuì měi', 'Có ước mơ là đẹp nhất'),
  stubLesson(6, '天搖地動', '天摇地动', 'Tiān yáo dì dòng', 'Trời rung đất chuyển'),
  stubLesson(7, '大學生的事', '大学生的事', 'Dàxuéshēng de shì', 'Chuyện của sinh viên'),
  stubLesson(8, '他們的選擇', '他们的选择', 'Tāmen de xuǎnzé', 'Lựa chọn của họ'),
  stubLesson(9, '再談台灣故事', '再谈台湾故事', 'Zài tán Táiwān gùshì', 'Lại nói chuyện Đài Loan'),
  stubLesson(10, '應徵', '应征', 'Yìngzhēng', 'Ứng tuyển'),
  stubLesson(11, '文化、種族的大熔爐', '文化、种族的大熔炉', 'Wénhuà, zhǒngzú de dà rónglú', 'Lò nung văn hóa, chủng tộc'),
  stubLesson(12, '期待美好的未來', '期待美好的未来', 'Qídài měihǎo de wèilái', 'Mong đợi tương lai tươi đẹp')
]
