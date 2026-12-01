import { describe, expect, it } from 'vitest'
import defaultTo from '../../src/defaultTo.js'

describe('defaultTo — additional tests', () => {
  it('OT-D-01: documented retained defined value', () => {
    expect(defaultTo(1, 10)).toBe(1)
  })

  it('OT-D-02: documented undefined uses default', () => {
    expect(defaultTo(undefined, 10)).toBe(10)
  })

  it('OT-D-03: null uses default (nullish)', () => {
    expect(defaultTo(null, 10)).toBe(10)
  })

  it('OT-D-04: NaN uses default per documented contract', () => {
    expect(defaultTo(NaN, 10)).toBe(10)
  })

  it('OT-D-05: zero is retained (not a fallback trigger)', () => {
    expect(defaultTo(0, 10)).toBe(0)
  })

  it('OT-D-06: empty string is retained', () => {
    expect(defaultTo('', 'fallback')).toBe('')
  })

  it('OT-D-07: false is retained', () => {
    expect(defaultTo(false, true)).toBe(false)
  })
})
