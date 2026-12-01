import { describe, expect, it } from 'vitest'
import clamp from '../../src/clamp.js'

/**
 * AI-assisted suite generated from the public clamp contract/JSDoc.
 * Provenance: see tests/ai-assisted/AI_USAGE.md
 * Expectations are contract/example-based, not taken from implementation output.
 */
describe('clamp — AI-assisted tests', () => {
  it('AI-C-01: documented example clamp(-10, -5, 5) returns -5', () => {
    expect(clamp(-10, -5, 5)).toBe(-5)
  })

  it('AI-C-02: documented example clamp(10, -5, 5) returns 5', () => {
    expect(clamp(10, -5, 5)).toBe(5)
  })

  it('AI-C-03: value strictly inside bounds is unchanged', () => {
    expect(clamp(0, -5, 5)).toBe(0)
  })

  it('AI-C-04: value equal to lower bound is unchanged', () => {
    expect(clamp(-5, -5, 5)).toBe(-5)
  })

  it('AI-C-05: value equal to upper bound is unchanged', () => {
    expect(clamp(5, -5, 5)).toBe(5)
  })

  it('AI-C-06: zero bounds clamp positive overflow to 0', () => {
    expect(clamp(3, 0, 0)).toBe(0)
  })

  it('AI-C-07: zero as in-range value with positive bounds', () => {
    expect(clamp(0, 0, 10)).toBe(0)
  })

  it('AI-C-08: Number input NaN remains NaN (special numeric input)', () => {
    expect(clamp(Number.NaN, 0, 1)).toBeNaN()
  })
})
