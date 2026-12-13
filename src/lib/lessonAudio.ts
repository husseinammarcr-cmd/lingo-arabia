/**
 * Lesson audio playback.
 *
 * المصدر الأساسي: TTS على الخادم (https://api.lingoarab.com/tts).
 * احتياطي: Web Speech API في المتصفح إذا فشل الخادم (شبكة/شهادة/انقطاع)،
 * حتى لا يبقى درس بلا نطق أبداً. أول فشل يخزَّن في الجلسة لتفادي تأخير متكرر.
 */

const TTS_ENDPOINT = 'https://api.lingoarab.com/tts';
const FALLBACK_FLAG = 'la_tts_server_down';
const FETCH_TIMEOUT_MS = 4000;

const urlCache = new Map<string, string>();
let currentAudio: HTMLAudioElement | null = null;
let serverDown = typeof sessionStorage !== 'undefined' && sessionStorage.getItem(FALLBACK_FLAG) === '1';

function markServerDown() {
  serverDown = true;
  try {
    sessionStorage.setItem(FALLBACK_FLAG, '1');
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('lingo:tts-fallback'));
  }
}

function stopCurrent() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      /* ignore */
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }
}

function speakWithBrowser(text: string): Promise<void> {
  return new Promise<void>((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    // اختيار صوت إنجليزي إن وُجد
    const voices = window.speechSynthesis.getVoices();
    const english = voices.find((v) => /^en(-|_)?/i.test(v.lang));
    if (english) utterance.voice = english;
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    // بعض المتصفحات لا تطلق onend إذا توقف النطق — سقف زمني احتياطي
    const guard = window.setTimeout(resolve, Math.max(4000, text.split(/\s+/).length * 500));
    utterance.onend = () => {
      window.clearTimeout(guard);
      resolve();
    };
    window.speechSynthesis.speak(utterance);
  });
}

async function getAudioUrl(text: string): Promise<string> {
  const key = text.trim();
  const cached = urlCache.get(key);
  if (cached) return cached;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  const res = await fetch(TTS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: key }),
    signal: controller.signal,
  }).finally(() => clearTimeout(timer));

  if (!res.ok) throw new Error(`TTS request failed (${res.status})`);
  const blob = await res.blob();
  if (!blob || blob.size < 100) throw new Error('TTS returned empty audio');
  const url = URL.createObjectURL(blob);
  urlCache.set(key, url);
  return url;
}

/**
 * Play a piece of lesson text.
 * Resolves when playback ends. Never rejects: عند فشل الخادم يتحول تلقائياً
 * إلى صوت المتصفح.
 */
export async function playLessonAudio(text: string): Promise<void> {
  const clean = (text || '').trim();
  if (!clean) return;

  stopCurrent();

  if (!serverDown) {
    try {
      const url = await getAudioUrl(clean);
      await new Promise<void>((resolve) => {
        const audio = new Audio(url);
        currentAudio = audio;
        audio.onended = () => {
          if (currentAudio === audio) currentAudio = null;
          resolve();
        };
        audio.onerror = () => {
          if (currentAudio === audio) currentAudio = null;
          resolve();
        };
        audio.play().catch(() => {
          if (currentAudio === audio) currentAudio = null;
          resolve();
        });
      });
      return;
    } catch (e) {
      console.warn('[lessonAudio] server TTS unavailable, using browser voice:', e);
      markServerDown();
    }
  }

  await speakWithBrowser(clean);
}

export function stopLessonAudio() {
  stopCurrent();
}

export function isServerTtsAvailable() {
  return !serverDown;
}
