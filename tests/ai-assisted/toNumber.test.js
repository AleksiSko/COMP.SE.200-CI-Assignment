import { describe, expect, it } from 'vitest'
import toNumber from '../../src/toNumber.js'

/**
 * AI-assisted suite generated from the public toNumber contract/JSDoc.
 * Provenance: see tests/ai-assisted/AI_USAGE.md
 * Expectations are contract/example-based (and clearly labeled assumptions), not implementation output.
 */
describe('toNumber — AI-assisted tests', () => {
  it('AI-N-01: documented example toNumber(3.2) returns 3.2', () => {
    expect(toNumber(3.2)).toBe(3.2)
  })

  it('AI-N-02: documented example toNumber(Number.MIN_VALUE) returns 5e-324', () => {
    expect(toNumber(Number.MIN_VALUE)).toBe(5e-324)
  })

  it('AI-N-03: documented example toNumber(Infinity) returns Infinity', () => {
    expect(toNumber(Infinity)).toBe(Infinity)
  })

  it('AI-N-04: documented example toNumber(\'3.2\') returns 3.2', () => {
    expect(toNumber('3.2')).toBe(3.2)
  })

  it('AI-N-05: -Infinity remains -Infinity (number passthrough assumption)', () => {
    expect(toNumber(-Infinity)).toBe(-Infinity)
  })

  it('AI-N-06: empty string converts to 0 (JS ToNumber-style assumption)', () => {
    expect(toNumber('')).toBe(0)
  })

  it('AI-N-07: boolean true converts to 1 (JS ToNumber-style assumption)', () => {
    expect(toNumber(true)).toBe(1)
  })

  it('AI-N-08: boolean false converts to 0 (JS ToNumber-style assumption)', () => {
    expect(toNumber(false)).toBe(0)
  })

  it('AI-N-09: null converts to 0 (JS ToNumber-style assumption)', () => {
    expect(toNumber(null)).toBe(0)
  })

  it('AI-N-10: undefined converts to NaN (JS ToNumber-style assumption)', () => {
    expect(toNumber(undefined)).toBeNaN()
  })

  it('AI-N-11: object valueOf number is unboxed (object conversion assumption)', () => {
    expect(toNumber({ valueOf: () => 7 })).toBe(7)
  })

  it('AI-N-12: Symbol input yields NaN (non-numeric special type assumption)', () => {
    expect(toNumber(Symbol('x'))).toBeNaN()
  })
})
