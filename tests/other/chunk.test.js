import { describe, expect, it } from 'vitest'
import chunk from '../../src/chunk.js'

describe('chunk — additional tests', () => {
  it('OT-K-01: documented even split into pairs', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']])
  })

  it('OT-K-02: documented remainder forms a final shorter chunk', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']])
  })

  it('OT-K-03: empty array returns empty array', () => {
    expect(chunk([], 2)).toEqual([])
  })

  it('OT-K-04: default size 1 yields singleton chunks', () => {
    expect(chunk(['a', 'b'])).toEqual([['a'], ['b']])
  })

  it('OT-K-05: size 0 returns empty array', () => {
    expect(chunk(['a', 'b'], 0)).toEqual([])
  })

  it('OT-K-06: nullish array returns empty array', () => {
    expect(chunk(null, 2)).toEqual([])
  })
})
