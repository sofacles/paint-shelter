import { expect, test, describe } from 'vitest'
import { aOrAnd } from '@/lib/utils'

describe('aOrAnd', () => {
    test('returns "an" for words starting with a vowel', () => {
        expect(aOrAnd('eggshell')).toBe('an')
        expect(aOrAnd('other')).toBe('an')
        expect(aOrAnd('umbrella')).toBe('an')
        expect(aOrAnd('item')).toBe('an')
        expect(aOrAnd('apple')).toBe('an')
    })

    test('returns "a" for words starting with a consonant', () => {
        expect(aOrAnd('flat')).toBe('a')
        expect(aOrAnd('semi-gloss')).toBe('a')
        expect(aOrAnd('Benjamin')).toBe('a')
    })

    test('is case-insensitive for the first letter', () => {
        expect(aOrAnd('Eggshell')).toBe('an')
        expect(aOrAnd('ULTRA')).toBe('an')
        expect(aOrAnd('Flat')).toBe('a')
    })

    test('returns "a" for an empty string', () => {
        expect(aOrAnd('')).toBe('a')
    })

    test('treats "y" as a consonant', () => {
        expect(aOrAnd('yellow')).toBe('a')
    })
})
