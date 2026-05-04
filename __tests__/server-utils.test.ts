import { expect, test, describe } from 'vitest'
import { ObjectId } from 'mongodb'
import { convertToPaintType, convertToAdminPaintType } from '@/lib/server-utils'

const id = new ObjectId()
const emailRefId = new ObjectId()
const postedOn = new Date('2024-01-15')

const mongoDoc = {
    _id: id,
    emailConfirmed: true,
    emailRef: emailRefId,
    rgb: 'a3b2c1',
    name: 'Calm Blue',
    imageName: 'p123.jpg',
    brand: 'Behr',
    quantity: 'less than a gallon',
    sheen: 'eggshell',
    zipCode: '97201',
    postedOn,
}

describe('convertToPaintType', () => {
    test('converts ObjectId fields to strings', () => {
        const result = convertToPaintType(mongoDoc)
        expect(result._id).toBe(id.toString())
        expect(result.emailRef).toBe(emailRefId.toString())
    })

    test('passes through scalar fields unchanged', () => {
        const result = convertToPaintType(mongoDoc)
        expect(result.rgb).toBe('a3b2c1')
        expect(result.name).toBe('Calm Blue')
        expect(result.brand).toBe('Behr')
        expect(result.zipCode).toBe('97201')
        expect(result.postedOn).toBe(postedOn)
    })
})

describe('convertToAdminPaintType', () => {
    const adminDoc = { ...mongoDoc, email: 'donor@example.com' }

    test('converts ObjectId fields to strings', () => {
        const result = convertToAdminPaintType(adminDoc)
        expect(result._id).toBe(id.toString())
        expect(result.emailRef).toBe(emailRefId.toString())
    })

    test('includes email field', () => {
        const result = convertToAdminPaintType(adminDoc)
        expect(result.email).toBe('donor@example.com')
    })

    test('passes through scalar fields unchanged', () => {
        const result = convertToAdminPaintType(adminDoc)
        expect(result.sheen).toBe('eggshell')
        expect(result.quantity).toBe('less than a gallon')
        expect(result.imageName).toBe('p123.jpg')
    })
})
