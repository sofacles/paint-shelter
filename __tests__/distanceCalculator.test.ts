import { expect, test, describe } from 'vitest'
import GetDistanceBetween from '@/lib/distanceCalculator'

describe('GetDistanceBetween', () => {
    test('returns 0 for identical coordinates', () => {
        expect(GetDistanceBetween(40.7128, -74.006, 40.7128, -74.006)).toBe(0)
    })

    test('NYC to LA is roughly 2450 miles', () => {
        // NYC: 40.7128, -74.0060  |  LA: 34.0522, -118.2437
        const miles = GetDistanceBetween(40.7128, -74.006, 34.0522, -118.2437)
        expect(miles).toBeGreaterThan(2400)
        expect(miles).toBeLessThan(2500)
    })

    test('is symmetric — A to B equals B to A', () => {
        const lat1 = 47.6062, lon1 = -122.3321 // Seattle
        const lat2 = 37.7749, lon2 = -122.4194 // San Francisco
        expect(GetDistanceBetween(lat1, lon1, lat2, lon2)).toBeCloseTo(
            GetDistanceBetween(lat2, lon2, lat1, lon1), 5
        )
    })

    test('short distance is plausible — neighbors ~20 miles apart', () => {
        // Two points roughly 20 miles apart in the midwest
        const miles = GetDistanceBetween(41.85, -87.65, 42.0, -87.65)
        expect(miles).toBeGreaterThan(10)
        expect(miles).toBeLessThan(30)
    })
})
