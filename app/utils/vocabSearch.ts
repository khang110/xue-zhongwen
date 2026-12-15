import type { VocabItem } from '../../types/vocab'

/** Bỏ dấu thanh pinyin và dấu tiếng Việt, hạ chữ thường: "nǐ hǎo" -> "ni hao". */
export function normalizeLatin(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .replace(/ü/g, 'u')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Tìm từ theo chữ Hán (phồn/giản), pinyin (có hoặc không dấu), nghĩa tiếng Việt hoặc tiếng Anh.
 * Kết quả được xếp: khớp chính xác > khớp đầu > khớp ở giữa.
 */
export function searchVocab(items: VocabItem[], query: string, limit = 100): VocabItem[] {
  const raw = query.trim()
  if (!raw) return []
  const q = normalizeLatin(raw)
  const qCompact = q.replace(/ /g, '')

  const scored: { item: VocabItem; score: number }[] = []
  for (const item of items) {
    let score = 0
    if (item.traditional === raw || item.simplified === raw) score = 100
    else if (item.traditional.startsWith(raw) || item.simplified.startsWith(raw)) score = 80
    else if (item.traditional.includes(raw) || item.simplified.includes(raw)) score = 60

    if (!score) {
      const py = normalizeLatin(item.pinyin)
      const pyCompact = py.replace(/ /g, '')
      if (py === q || pyCompact === qCompact) score = 90
      else if (py.startsWith(q) || pyCompact.startsWith(qCompact)) score = 70
      else if (py.includes(q) || pyCompact.includes(qCompact)) score = 50
    }

    if (!score) {
      const vi = normalizeLatin(item.meaningVi)
      const en = item.meaningEn.toLowerCase()
      const ql = raw.toLowerCase()
      if (vi === q || en === ql) score = 85
      else if (vi.startsWith(q) || en.startsWith(ql)) score = 65
      else if (vi.includes(q) || en.includes(ql)) score = 40
    }

    if (score) scored.push({ item, score })
  }
  return scored
    .sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id))
    .slice(0, limit)
    .map((s) => s.item)
}
