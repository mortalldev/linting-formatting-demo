import { describe, it, expect } from 'vitest'
import { add, isEven, capitalize } from './index.js'

describe('add', () => {
    it('adds two numbers', () => {
        expect(add(2, 3)).toBe(5)
    })
    it('works with negative numbers', () => {
        expect(add(-1, 1)).toBe(0)
    })
})

describe('isEven', () => {
    it('returns true for even number', () => {
        expect(isEven(4)).toBe(true)
    })
    it('returns false for odd number', () => {
        expect(isEven(3)).toBe(false)
    })
})

describe('capitalize', () => {
    it('capitalizes first letter', () => {
        expect(capitalize('hello')).toBe('Hello')
    })
})
