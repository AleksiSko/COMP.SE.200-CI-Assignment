import { describe, expect, it } from 'vitest'
import reduce from '../../src/reduce.js'

describe('reduce — additional tests', () => {
  it('OT-R-01: documented sum with initial accumulator', () => {
    expect(reduce([1, 2], (sum, n) => sum + n, 0)).toBe(3)
  })

  it('OT-R-02: without accumulator uses first element as initial value', () => {
    expect(reduce([1, 2, 3], (sum, n) => sum + n)).toBe(6)
  })

  it('OT-R-03: empty array with initial accumulator returns accumulator', () => {
    expect(reduce([], (sum, n) => sum + n, 10)).toBe(10)
  })

  it('OT-R-04: object collection groups keys by value (documented style)', () => {
    const result = reduce({ a: 1, b: 2, c: 1 }, (acc, value, key) => {
      ;(acc[value] || (acc[value] = [])).push(key)
      return acc
    }, {})
    expect(result[1].sort()).toEqual(['a', 'c'])
    expect(result[2]).toEqual(['b'])
  })

  it('OT-R-05: iteratee receives accumulator, value, index, collection', () => {
    const calls = []
    reduce(['x', 'y'], (acc, value, index, collection) => {
      calls.push({ acc, value, index, collection })
      return acc + value
    }, '')
    expect(calls).toEqual([
      { acc: '', value: 'x', index: 0, collection: ['x', 'y'] },
      { acc: 'x', value: 'y', index: 1, collection: ['x', 'y'] },
    ])
  })
})
