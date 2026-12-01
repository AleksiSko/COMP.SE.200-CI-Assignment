import { describe, expect, it } from 'vitest'
import filter from '../../src/filter.js'

describe('filter — additional tests', () => {
  it('OT-F-01: documented example keeps truthy-matching objects', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false },
    ]
    expect(filter(users, ({ active }) => active)).toEqual([{ user: 'barney', active: true }])
  })

  it('OT-F-02: all matching elements are retained in order', () => {
    expect(filter([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([2, 4])
  })

  it('OT-F-03: no matches returns an empty array', () => {
    expect(filter([1, 3, 5], (n) => n % 2 === 0)).toEqual([])
  })

  it('OT-F-04: empty input array returns an empty array', () => {
    expect(filter([], () => true)).toEqual([])
  })

  it('OT-F-05: predicate receives value, index, array', () => {
    const seen = []
    filter(['a', 'b'], (value, index, array) => {
      seen.push({ value, index, array })
      return true
    })
    expect(seen).toEqual([
      { value: 'a', index: 0, array: ['a', 'b'] },
      { value: 'b', index: 1, array: ['a', 'b'] },
    ])
  })
})
