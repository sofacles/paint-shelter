// @vitest-environment node
import { describe, test, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { MongoClient } from 'mongodb'
import { BLANK_PNG_URL } from '@/lib/constants'

// ---------- Mocks ----------
// vi.mock calls are hoisted to the top of the file, so they take effect
// before any module under test is imported.

const blobPutMock = vi.fn(async (filename: string) => ({
    url: `https://blob.test/${filename}`,
}))
vi.mock('@vercel/blob', () => ({
    put: blobPutMock,
}))

const emailSendMock = vi.fn(async () => ({ data: { id: 'mock-id' }, error: null }))
vi.mock('resend', () => ({
    Resend: class {
        emails = { send: emailSendMock }
    },
}))

vi.mock('next/cache', () => ({
    revalidatePath: vi.fn(),
}))

// Replace `after()` with synchronous execution so the test can assert on the email
// having been sent before the test finishes.
vi.mock('next/server', async (importOriginal) => {
    const actual = await importOriginal<typeof import('next/server')>()
    return {
        ...actual,
        after: (fn: () => Promise<unknown> | unknown) => fn(),
    }
})

// ---------- Test setup ----------

let mongoServer: MongoMemoryServer
let mongoClient: MongoClient
let POST: typeof import('@/app/api/paint/route').POST

beforeAll(async () => {
    // Pin to a MongoDB version that doesn't require AVX (8.x does, 6.x doesn't)
    mongoServer = await MongoMemoryServer.create({
        binary: { version: '6.0.14' },
    })
    process.env.MONGO_URI = mongoServer.getUri()
    process.env.RESEND_API_KEY = 'test-key'

    // Dynamic import so MONGO_URI is in place before dbAccess.ts reads it.
    const routeModule = await import('@/app/api/paint/route')
    POST = routeModule.POST

    mongoClient = new MongoClient(process.env.MONGO_URI)
    await mongoClient.connect()
}, 60_000) // first run downloads the mongo binary

afterAll(async () => {
    await mongoClient?.close()
    await mongoServer?.stop()
})

beforeEach(async () => {
    blobPutMock.mockClear()
    emailSendMock.mockClear()
    const db = mongoClient.db('paints')
    await db.collection('paintCans').deleteMany({})
    await db.collection('personsWithEmails').deleteMany({})
})

// ---------- Tests ----------

const buildFormData = (overrides: Record<string, string | File> = {}) => {
    const fd = new FormData()
    fd.set('email', 'donor@example.com')
    fd.set('brand', 'Behr')
    fd.set('name', 'Calm Blue')
    fd.set('rgb', 'a3b2c1')
    fd.set('quantity', 'less than a gallon')
    fd.set('sheen', 'eggshell')
    fd.set('zipCode', '97201')
    for (const [k, v] of Object.entries(overrides)) fd.set(k, v)
    return fd
}

const buildRequest = (formData: FormData) =>
    new Request('http://localhost/api/paint', { method: 'POST', body: formData })

describe('POST /api/paint', () => {
    test('inserts a paintCan and a personsWithEmails document, and queues the donor confirmation email', async () => {
        const response = await POST(buildRequest(buildFormData()) as never)
        const body = await response.json()

        expect(body.success).toBe(true)

        const db = mongoClient.db('paints')
        const paints = await db.collection('paintCans').find({}).toArray()
        expect(paints).toHaveLength(1)
        expect(paints[0]).toMatchObject({
            brand: 'Behr',
            name: 'Calm Blue',
            email: 'donor@example.com',
            rgb: 'a3b2c1',
            zipCode: '97201',
        })

        const persons = await db.collection('personsWithEmails').find({}).toArray()
        expect(persons).toHaveLength(1)
        expect(persons[0]).toMatchObject({
            email: 'donor@example.com',
            emailConfirmed: false,
        })
        expect(typeof persons[0].secret).toBe('string')

        // The paint document references the person via emailRef
        expect(paints[0].emailRef.toString()).toBe(persons[0]._id.toString())

        // Confirmation email was sent to the donor
        expect(emailSendMock).toHaveBeenCalledOnce()
        expect(emailSendMock.mock.calls[0][0]).toMatchObject({
            to: 'donor@example.com',
        })
    })

    test('uploads the file to blob storage and stores the returned URL on the paint', async () => {
        const file = new File(['fake-image-bytes'], 'paint.jpg', { type: 'image/jpeg' })
        const response = await POST(buildRequest(buildFormData({ uploadPhoto: file })) as never)
        const body = await response.json()

        expect(body.success).toBe(true)
        expect(blobPutMock).toHaveBeenCalledOnce()

        const db = mongoClient.db('paints')
        const paint = await db.collection('paintCans').findOne({})
        expect(paint?.imageName).toMatch(/^https:\/\/blob\.test\//)
    })

    test('uses default imageName "blank.png" when no photo is uploaded', async () => {
        const response = await POST(buildRequest(buildFormData()) as never)
        expect((await response.json()).success).toBe(true)
        expect(blobPutMock).not.toHaveBeenCalled()

        const paint = await mongoClient.db('paints').collection('paintCans').findOne({})
        expect(paint?.imageName).toBe(BLANK_PNG_URL)
    })
})
