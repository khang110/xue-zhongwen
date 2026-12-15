import { describe, expect, it } from 'vitest'
import type { VocabItem } from '../../types/vocab'
import { searchVocab } from './vocabSearch'

const mk = (id: string, traditional: string, simplified: string, pinyin: string, meaningVi: string, meaningEn = ''): VocabItem => ({
  id, lessonId: 'lesson-01', order: 1, group: 'vocab1', traditional, simplified, pinyin,
  wordClass: ['N'], meaningVi, meaningEn, examples: []
})

const items = [
  mk('a', '你好', '你好', 'nǐ hǎo', 'xin chào', 'hello'),
  mk('b', '學習', '学习', 'xuéxí', 'học tập', 'to study'),
  mk('c', '學', '学', 'xué', 'học', 'to learn')
]

describe('searchVocab', () => {
  it('returns nothing for empty query', () => {
    expect(searchVocab(items, '  ')).toEqual([])
  })
  it('matches simplified and traditional characters', () => {
    expect(searchVocab(items, '学习').map((i) => i.id)).toEqual(['b'])
    expect(searchVocab(items, '學習').map((i) => i.id)).toEqual(['b'])
  })
  it('matches pinyin without tone marks, with or without spaces', () => {
    expect(searchVocab(items, 'ni hao')[0]?.id).toBe('a')
    expect(searchVocab(items, 'nihao')[0]?.id).toBe('a')
  })
  it('matches Vietnamese without diacritics and ranks exact first', () => {
    expect(searchVocab(items, 'hoc').map((i) => i.id)).toEqual(['c', 'b'])
  })
  it('matches English', () => {
    expect(searchVocab(items, 'hello')[0]?.id).toBe('a')
  })
})
