let didInit = false
let queueSession = 0
let endActiveQueue: (() => void) | null = null

function bumpSession() {
  queueSession++
  const end = endActiveQueue
  endActiveQueue = null
  end?.()
}

function pickBestZhVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const priority = ['zh-TW', 'zh-HK', 'zh-CN', 'zh']
  for (const lang of priority) {
    const match = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase())
    if (match) return match
  }
  return voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ?? null
}

/**
 * Đọc to từ vựng/câu ví dụ tiếng Trung bằng Web Speech API của trình duyệt.
 * Ưu tiên giọng zh-TW (Đài Loan) > zh-HK > zh-CN > zh; nếu chỉ có giọng zh-CN,
 * gọi speak() với `simplifiedText` để đọc đúng vì một số giọng không đọc tốt chữ phồn thể.
 */
export function useSpeech() {
  const isSupported = useState<boolean>('speech-supported', () => false)
  const zhVoice = useState<SpeechSynthesisVoice | null>('speech-zh-voice', () => null)

  function loadVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    const voices = window.speechSynthesis.getVoices()
    if (voices.length === 0) return
    zhVoice.value = pickBestZhVoice(voices)
    isSupported.value = zhVoice.value !== null
  }

  function init() {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      isSupported.value = false
      return
    }
    loadVoices()
    if (!didInit) {
      didInit = true
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
    }
  }

  function speak(text: string, opts?: { rate?: number; simplifiedText?: string; _inQueue?: boolean }) {
    if (!opts?._inQueue) bumpSession() // phát lẻ -> huỷ hàng đợi đang chạy
    if (typeof window === 'undefined' || !window.speechSynthesis || !zhVoice.value) return

    const voiceLang = zhVoice.value.lang.toLowerCase()
    const isMainlandVoice = voiceLang === 'zh-cn' || voiceLang === 'zh'
    const content = isMainlandVoice && opts?.simplifiedText ? opts.simplifiedText : text

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(content)
    utterance.voice = zhVoice.value
    utterance.lang = zhVoice.value.lang
    utterance.rate = opts?.rate ?? 0.85
    window.speechSynthesis.speak(utterance)
    return utterance
  }

  /**
   * Đọc lần lượt nhiều câu/đoạn. Gọi speak() hoặc speakQueue() lần khác sẽ huỷ phiên cũ.
   * `onIndex` báo câu đang đọc; `onDone` gọi khi đọc xong hoặc bị dừng.
   */
  function speakQueue(
    items: { text: string; simplifiedText?: string }[],
    opts?: { rate?: number; startAt?: number; onIndex?: (i: number) => void; onDone?: () => void }
  ) {
    bumpSession()
    const session = queueSession
    endActiveQueue = opts?.onDone ?? null
    let i = Math.max(0, opts?.startAt ?? 0)
    const next = () => {
      if (session !== queueSession) return
      if (i >= items.length) {
        endActiveQueue = null
        opts?.onDone?.()
        return
      }
      const idx = i++
      const item = items[idx]!
      opts?.onIndex?.(idx)
      const u = speak(item.text, { rate: opts?.rate, simplifiedText: item.simplifiedText, _inQueue: true })
      if (!u) {
        endActiveQueue = null
        opts?.onDone?.()
        return
      }
      // speak() huỷ hàng đợi cũ bằng cancel(); onend của câu bị huỷ sẽ bị bỏ qua nhờ session.
      u.onend = next
      u.onerror = (e) => {
        if (session !== queueSession) return
        if (e.error === 'canceled' || e.error === 'interrupted') return
        next()
      }
    }
    next()
    return () => stop(session)
  }

  function stop(session?: number) {
    if (session !== undefined && session !== queueSession) return
    bumpSession()
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel()
  }

  function pause() {
    if (typeof window !== 'undefined') window.speechSynthesis?.pause()
  }

  function resume() {
    if (typeof window !== 'undefined') window.speechSynthesis?.resume()
  }

  init()

  return { isSupported, zhVoice, speak, speakQueue, stop, pause, resume }
}
