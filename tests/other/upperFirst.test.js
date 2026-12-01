import { describe, expect, it } from 'vitest'
import upperFirst from '../../src/upperFirst.js'

describe('upperFirst — additional tests', () => {
  it('OT-U-01: documented lower-case word capitalizes first character', () => {
    expect(upperFirst('fred')).toBe('Fred')
  })

  it('OT-U-02: documented already-upper word is unchanged', () => {
    expect(upperFirst('FRED')).toBe('FRED')
  })

  it('OT-U-03: empty string remains empty', () => {
    expect(upperFirst('')).toBe('')
  })

  it('OT-U-04: single character is upper-cased', () => {
    expect(upperFirst('a')).toBe('A')
  })

  it('OT-U-05: leading space is the first character (unchanged space)', () => {
    expect(upperFirst(' fred')).toBe(' fred')
  })
})
