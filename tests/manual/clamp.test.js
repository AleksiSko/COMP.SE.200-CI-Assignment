import { describe, expect, it } from 'vitest'
import clamp from '../../src/clamp.js'

/**
 * Part 1 planned baseline suite.
 * Implementation of these pre-planned cases was AI-assisted (Cursor).
 * Expectations follow the documented clamp contract, not the current implementation output.
 */
describe('clamp — Part 1 planned tests', () => {
  it('UT-1-01: clamp(5, 1, 10) returns 5 (value within bounds)', () => {
    expect(clamp(5, 1, 10)).toBe(5)
  })

  it('UT-1-02: clamp(-1, 1, 10) returns 1 (below lower bound)', () => {
    expect(clamp(-1, 1, 10)).toBe(1)
  })

  it('UT-1-03: clamp(15, 1, 10) returns 10 (above upper bound)', () => {
    expect(clamp(15, 1, 10)).toBe(10)
  })

  it('UT-1-04: clamp(1, 1, 10) returns 1 (equal to lower bound)', () => {
    expect(clamp(1, 1, 10)).toBe(1)
  })

  it('UT-1-05: clamp(10, 1, 10) returns 10 (equal to upper bound)', () => {
    expect(clamp(10, 1, 10)).toBe(10)
  })

  it('UT-1-06: clamp(4, 3, 3) returns 3 (lower equals upper)', () => {
    expect(clamp(4, 3, 3)).toBe(3)
  })

  it('UT-1-07: clamp(-2, -5, -1) returns -2 (negative range, value within bounds)', () => {
    expect(clamp(-2, -5, -1)).toBe(-2)
  })

  it('UT-1-08: clamp(NaN, 1, 10) returns NaN', () => {
    expect(clamp(NaN, 1, 10)).toBeNaN()
  })
})
