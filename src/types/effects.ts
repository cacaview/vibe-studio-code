export type EffectType = 'shake' | 'flash' | 'rocket' | 'fireworks'

export interface EffectState {
  shakeActive: boolean
  redFlashActive: boolean
  rocketActive: boolean
  fireworksActive: boolean
  slotSpinActive: boolean
}
