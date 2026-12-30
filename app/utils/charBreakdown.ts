import { pinyin } from 'pinyin-pro'
import type { VocabItem } from '../../types/vocab'
import { CHAR_GLOSS } from '../data/charGloss'

export interface CharPart {
  /** chữ phồn thể */
  traditional: string
  /** chữ giản thể */
  simplified: string
  /** pinyin của riêng chữ này trong từ (nếu xác định được) */
  pinyin?: string
  gloss: string
}

const norm = (s: string) => s.toLowerCase().replace(/[\s'’]/g, '')
const stripTone = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w']
const FINALS = [
  'iang', 'iong', 'uang', 'ueng', 'ang', 'eng', 'ing', 'ong', 'ian', 'iao', 'uai', 'uan', 'uen',
  'ai', 'ei', 'ao', 'ou', 'an', 'en', 'in', 'un', 'ia', 'ie', 'iu', 'ua', 'uo', 'ui', 'er',
  'a', 'o', 'e', 'i', 'u'
]

/** Cắt chuỗi pinyin (không dấu cách) thành đúng `count` âm tiết; trả về null nếu không cắt được. */
function splitSyllables(pinyinStr: string, count: number): string[] | null {
  const plain = stripTone(pinyinStr).replace(/ü/g, 'u')
  const go = (pos: number, left: number): string[] | null => {
    if (left === 0) return pos === plain.length ? [] : null
    if (pos >= plain.length) return null
    const inits = ['', ...INITIALS.filter((i) => plain.startsWith(i, pos))].reverse()
    for (const ini of inits) {
      for (const fin of FINALS) {
        if (!plain.startsWith(fin, pos + ini.length)) continue
        const len = ini.length + fin.length
        const tail = go(pos + len, left - 1)
        if (tail) return [pinyinStr.slice(pos, pos + len), ...tail]
      }
    }
    return null
  }
  return go(0, count)
}

/**
 * Tách pinyin của từ theo từng chữ, đối chiếu với pinyin trong sách để chọn đúng âm đọc
 * (chữ đa âm / thanh nhẹ). Trả về mảng undefined nếu không khớp được.
 */
function alignPinyin(simplified: string, bookPinyin: string): (string | undefined)[] {
  const chars = [...simplified]
  let rest = norm(bookPinyin)
  const out: (string | undefined)[] = []
  const whole = pinyin(simplified, { toneType: 'symbol', type: 'array' })
  for (let i = 0; i < chars.length; i++) {
    // âm nhi hoá: sách ghi "mótèr", chữ 儿 chỉ góp âm "r"
    if (chars[i] === '儿' && /^r(?![aeiouāáǎàēéěèīíǐìōóǒòūúǔù])/.test(rest)) {
      out.push('r')
      rest = rest.slice(1)
      continue
    }
    const cands = [whole[i], ...(pinyin(chars[i]!, { toneType: 'symbol', type: 'array', multiple: true }) as string[])].filter(
      (c): c is string => !!c
    )
    // thử cả dạng có thanh lẫn thanh nhẹ (sách ghi "ěrduo" nhưng pinyin-pro cho "duǒ")
    const hit = cands.find((c) => rest.startsWith(norm(c)))
    if (hit) {
      out.push(hit)
      rest = rest.slice(norm(hit).length)
      continue
    }
    const neutral = cands.find((c) => rest.startsWith(stripTone(c)))
    if (neutral) {
      out.push(stripTone(neutral))
      rest = rest.slice(stripTone(neutral).length)
      continue
    }
    return splitSyllables(norm(bookPinyin), chars.length) ?? chars.map(() => undefined)
  }
  return rest === '' ? out : (splitSyllables(norm(bookPinyin), chars.length) ?? chars.map(() => undefined))
}

/** Phân tích từ nhiều chữ thành từng chữ + nghĩa gốc. Trả về null nếu từ chỉ có 1 chữ hoặc thiếu nghĩa. */
export function breakdownWord(item: Pick<VocabItem, 'traditional' | 'simplified' | 'pinyin'>): CharPart[] | null {
  const trad = [...item.traditional]
  const simp = [...item.simplified]
  if (trad.length < 2 || trad.length !== simp.length) return null
  if (!trad.every((c) => CHAR_GLOSS[c])) return null
  const py = alignPinyin(item.simplified, item.pinyin)
  return trad.map((c, i) => ({ traditional: c, simplified: simp[i]!, pinyin: py[i], gloss: CHAR_GLOSS[c]! }))
}
