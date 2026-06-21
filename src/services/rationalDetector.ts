import { BAN_KEYWORDS } from '@/data/banKeywords'

// Build a single regex from all ban keywords, joined with '|'.
// Case-insensitive so mixed-language keywords still match.
const banRegex = new RegExp(
  BAN_KEYWORDS.map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'i',
)

/**
 * Rational Detector — scans user input for "rational" keywords
 * that violate the Vibe Coding doctrine (e.g. "设计模式", "TDD", "CAP定理").
 *
 * Returns true if a banned keyword is detected.
 */
export function detectRationalThought(text: string): boolean {
  return banRegex.test(text)
}
