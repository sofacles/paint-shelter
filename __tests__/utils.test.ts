import { expect, test, describe } from 'vitest'
import { aOrAn } from '@/lib/utils'

describe('aOrAn', () => {
    test('returns "an" for words starting with a vowel', () => {
        expect(aOrAn('eggshell')).toBe('an')
        expect(aOrAn('other')).toBe('an')
        expect(aOrAn('umbrella')).toBe('an')
        expect(aOrAn('item')).toBe('an')
        expect(aOrAn('apple')).toBe('an')
    })

    test('returns "a" for words starting with a consonant', () => {
        expect(aOrAn('flat')).toBe('a')
        expect(aOrAn('semi-gloss')).toBe('a')
        expect(aOrAn('Benjamin')).toBe('a')
    })

    test('is case-insensitive for the first letter', () => {
        expect(aOrAn('Eggshell')).toBe('an')
        expect(aOrAn('ULTRA')).toBe('an')
        expect(aOrAn('Flat')).toBe('a')
    })

    test('returns "a" for an empty string', () => {
        expect(aOrAn('')).toBe('a')
    })

    test('treats "y" as a consonant', () => {
        expect(aOrAn('yellow')).toBe('a')
    })
})
