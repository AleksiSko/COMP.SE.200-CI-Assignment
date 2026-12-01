import { describe, expect, it } from 'vitest'
import slice from '../../src/slice.js'

describe('slice — additional tests', () => {
  it('OT-S-01: documented slice from start to end of array', () => {
    expect(slice([1, 2, 3, 4], 2)).toEqual([3, 4])
  })

  it('OT-S-02: start and end select a middle range (end exclusive)', () => {
    expect(slice([1, 2, 3, 4], 1, 3)).toEqual([2, 3])
  })

  it('OT-S-03: empty array returns empty array', () => {
    expect(slice([], 0, 1)).toEqual([])
  })

  it('OT-S-04: nullish array-like input yields empty array', () => {
    expect(slice(null)).toEqual([])
  })

  it('OT-S-05: negative start counts from end', () => {
    expect(slice([1, 2, 3, 4], -2)).toEqual([3, 4])
  })

  it('OT-S-06: negative end counts from end', () => {
    expect(slice([1, 2, 3, 4], 1, -1)).toEqual([2, 3])
  })

  it('OT-S-07: start beyond end yields empty slice', () => {
    expect(slice([1, 2, 3], 3, 1)).toEqual([])
  })

  it('OT-S-08: omitted start defaults to 0', () => {
    expect(slice([1, 2, 3])).toEqual([1, 2, 3])
  })
})
