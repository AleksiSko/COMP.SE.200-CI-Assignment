import { describe, expect, it } from 'vitest'
import isEmpty from '../../src/isEmpty.js'

describe('isEmpty — additional tests', () => {
  it('OT-E-01: documented null is empty', () => {
    expect(isEmpty(null)).toBe(true)
  })

  it('OT-E-02: documented boolean true is empty (not a collection)', () => {
    expect(isEmpty(true)).toBe(true)
  })

  it('OT-E-03: documented number is empty (not a collection)', () => {
    expect(isEmpty(1)).toBe(true)
  })

  it('OT-E-04: documented non-empty array is not empty', () => {
    expect(isEmpty([1, 2, 3])).toBe(false)
  })

  it('OT-E-05: empty array is empty', () => {
    expect(isEmpty([])).toBe(true)
  })

  it('OT-E-06: documented non-empty string is not empty', () => {
    expect(isEmpty('abc')).toBe(false)
  })

  it('OT-E-07: empty string is empty', () => {
    expect(isEmpty('')).toBe(true)
  })

  it('OT-E-08: documented non-empty object is not empty', () => {
    expect(isEmpty({ a: 1 })).toBe(false)
  })

  it('OT-E-09: empty object is empty', () => {
    expect(isEmpty({})).toBe(true)
  })

  it('OT-E-10: empty Map/Set are empty; non-empty Set is not', () => {
    expect(isEmpty(new Map())).toBe(true)
    expect(isEmpty(new Set())).toBe(true)
    expect(isEmpty(new Set([1]))).toBe(false)
  })

  it('OT-E-11: Object.prototype is treated as an empty prototype object', () => {
    expect(isEmpty(Object.prototype)).toBe(true)
  })
})