import type { Lesson } from '../../../../types/lesson'
import { lessonDL1 } from './lesson-01'
import { lessonDL2 } from './lesson-02'
import { lessonDL3 } from './lesson-03'
import { lessonDL4 } from './lesson-04'
import { lessonDL5 } from './lesson-05'

/** Giao tiếp hằng ngày — mỗi tình huống đời sống là một bài (không thuộc giáo trình). Thêm tình huống = tạo lesson-NN.ts rồi import ở đây. */
export const dailyLessons: Lesson[] = [lessonDL1, lessonDL2, lessonDL3, lessonDL4, lessonDL5]
