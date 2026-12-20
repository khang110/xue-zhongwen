import { describe, expect, it } from 'vitest'
import { breakdownWord } from './charBreakdown'
import { getAllVocab } from '../data/lessons'

describe('breakdownWord', () => {
  it('splits a compound with per-character pinyin and gloss', () => {
    const r = breakdownWord({ traditional: '聊天室', simplified: '聊天室', pinyin: 'liáotiānshì' })!
    expect(r.map((p) => p.traditional)).toEqual(['聊', '天', '室'])
    expect(r.map((p) => p.pinyin)).toEqual(['liáo', 'tiān', 'shì'])
    expect(r[2]!.gloss).toBe('phòng')
  })
  it('handles neutral tone from the book pinyin', () => {
    const r = breakdownWord({ traditional: '耳朵', simplified: '耳朵', pinyin: 'ěrduo' })!
    expect(r.map((p) => p.pinyin)).toEqual(['ěr', 'duo'])
  })
  it('returns null for single characters', () => {
    expect(breakdownWord({ traditional: '哭', simplified: '哭', pinyin: 'kū' })).toBeNull()
  })
  it('covers every multi-character word in the app', () => {
    const multi = getAllVocab().filter((v) => [...v.traditional].length > 1 && /^\p{Script=Han}+$/u.test(v.traditional))
    const missing = multi.filter((v) => !breakdownWord(v)).map((v) => v.traditional)
    expect(missing).toEqual([])
    const noPinyin = multi.filter((v) => breakdownWord(v)!.some((p) => !p.pinyin)).map((v) => `${v.traditional} ${v.pinyin}`)
    expect(noPinyin).toEqual([])
  })
})
