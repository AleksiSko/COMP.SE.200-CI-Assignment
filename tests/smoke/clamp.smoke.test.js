import { describe, expect, it } from 'vitest'
import clamp from '../../src/clamp.js'

describe('clamp — smoke', () => {
  it('restricts a value above the upper bound to the upper bound (documented example)', () => {
    // Contract example from src/clamp.js:
    // clamp(10, -5, 5) // => 5
    expect(clamp(10, -5, 5)).toBe(5)
  })
})
