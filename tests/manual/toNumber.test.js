import { describe, expect, it } from 'vitest'
import toNumber from '../../src/toNumber.js'

/**
 * Part 1 planned baseline suite.
 * Implementation of these pre-planned cases was AI-assisted (Cursor).
 * Expectations follow Lodash-style / documented conversion behavior and the function contract.
 */
describe('toNumber — Part 1 planned tests', () => {
  it('UT-2-01: toNumber(3.2) returns 3.2', () => {
    expect(toNumber(3.2)).toBe(3.2)
  })

  it('UT-2-02: toNumber(\'3.2\') returns 3.2', () => {
    expect(toNumber('3.2')).toBe(3.2)
  })

  it('UT-2-03: toNumber(\' 12 \') returns 12', () => {
    expect(toNumber(' 12 ')).toBe(12)
  })

  it('UT-2-04: toNumber(\'abc\') returns NaN', () => {
    expect(toNumber('abc')).toBeNaN()
  })

  it('UT-2-05: toNumber(\'0b101\') returns 5', () => {
    expect(toNumber('0b101')).toBe(5)
  })

  it('UT-2-06: toNumber(\'0o17\') returns 15', () => {
    expect(toNumber('0o17')).toBe(15)
  })

  it('UT-2-07: toNumber(\'-0x1\') returns NaN', () => {
    expect(toNumber('-0x1')).toBeNaN()
  })

  it('UT-2-08: toNumber(Infinity) returns Infinity', () => {
    expect(toNumber(Infinity)).toBe(Infinity)
  })
})
