import { describe, expect, it } from 'vitest'
import toInteger from '../../src/toInteger.js'

describe('toInteger — additional tests', () => {
  it('OT-I-01: documented toInteger(3.2) returns 3', () => {
    expect(toInteger(3.2)).toBe(3)
  })

  it('OT-I-02: documented Number.MIN_VALUE returns 0', () => {
    expect(toInteger(Number.MIN_VALUE)).toBe(0)
  })

  it('OT-I-03: documented Infinity returns Number.MAX_VALUE', () => {
    expect(toInteger(Infinity)).toBe(1.7976931348623157e+308)
  })

  it('OT-I-04: documented numeric string truncates toward integer', () => {
    expect(toInteger('3.2')).toBe(3)
  })

  it('OT-I-05: negative fractional value truncates toward zero', () => {
    expect(toInteger(-3.7)).toBe(-3)
  })

  it('OT-I-06: already-integer value is unchanged', () => {
    expect(toInteger(4)).toBe(4)
  })

  it('OT-I-07: invalid string yields 0 via finite conversion', () => {
    expect(toInteger('abc')).toBe(0)
  })
})
