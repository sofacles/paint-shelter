// @vitest-environment node
import { describe, test, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { MongoClient, ObjectId } from 'mongodb'

// ---------- Mocks ----------

const emailSendMock = vi.fn(async () => ({ data: { id: 'mock-id' }, error: null }))
vi.mock('resend', () => ({
    Resend: class {
        emails = { send: emailSendMock }
    },
}))

vi.mock('next/cache', () => ({
    revalidatePath: vi.fn(),
}))

// Collect promises from after() so we can await them in tests
const afterPromises: Promise<unknown>[] = []

vi.mock('next/server', async (importOriginal) => {
    const actual = await importOriginal<typeof import('next/server')>()
    return {
        ...actual,
        after: (fn: () => Promise<unknown> | unknown) => {
            const result = fn()
            if (result instanceof Promise) {
                afterPromises.push(result)
            }
        },
    }
})

async function flushAfterCallbacks() {
    await Promise.all(afterPromises)
    afterPromises.length = 0
}

// ---------- Test setup ----------

let mongoServer: MongoMemoryServer
let mongoClient: MongoClient
let ConfirmRecipientEmailPage: typeof import('@/app/confirm-recipient-email/page').default

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create({
        binary: { version: '6.0.14' },
    })
    process.env.MONGO_URI = mongoServer.getUri()
    process.env.RESEND_API_KEY = 'test-key'

    // Dynamic import so MONGO_URI is in place before dbAccess.ts reads it.
    const pageModule = await import('@/app/confirm-recipient-email/page')
    ConfirmRecipientEmailPage = pageModule.default

    mongoClient = new MongoClient(process.env.MONGO_URI)
    await mongoClient.connect()
}, 60_000)

afterAll(async () => {
    await mongoClient?.close()
    await mongoServer?.stop()
})

beforeEach(async () => {
    emailSendMock.mockClear()
    const db = mongoClient.db('paints')
    await db.collection('paintCans').deleteMany({})
    await db.collection('personsWithEmails').deleteMany({})
    await db.collection('messages').deleteMany({})
})

// ---------- Helper: build searchParams for the page component ----------

function buildSearchParams(params: {
    email: string
    token: string
    paintId: string
    messageId: string
}): { searchParams: Promise<{ email: string; token: string; paintId: string; messageId: string }> } {
    return { searchParams: Promise.resolve(params) }
}

// ---------- Tests ----------

describe('confirm-recipient-email page', () => {
    test('sends email with only the message matching messageId when multiple messages exist for a paint', async () => {
        const db = mongoClient.db('paints')

        // Create donor
        const donorResult = await db.collection('personsWithEmails').insertOne({
            email: 'donor@example.com',
            secret: 'donor-secret-123',
            emailConfirmed: true,
        })

        // Create paint
        const paintResult = await db.collection('paintCans').insertOne({
            name: 'Ocean Blue',
            brand: 'Behr',
            emailRef: donorResult.insertedId,
            zipCode: '97201',
            postedOn: new Date(),
        })

        // Create 3 messages for the same paint (from different interested parties)
        await db.collection('messages').insertOne({
            paintId: paintResult.insertedId,
            text: 'I would love this paint for my bathroom!',
            emailConfirmed: false,
            secret: 'msg1-secret-token',
        })

        const message2Result = await db.collection('messages').insertOne({
            paintId: paintResult.insertedId,
            text: 'This is the CORRECT message that should be emailed to the donor',
            emailConfirmed: false,
            secret: 'msg2-secret-token',
        })

        await db.collection('messages').insertOne({
            paintId: paintResult.insertedId,
            text: 'Hey, is this paint still available?',
            emailConfirmed: false,
            secret: 'msg3-secret-token',
        })

        // Call the actual page component with message2's details
        await ConfirmRecipientEmailPage(buildSearchParams({
            email: 'recipient@example.com',
            token: 'msg2-secret-token',
            paintId: paintResult.insertedId.toString(),
            messageId: message2Result.insertedId.toString(),
        }))
        await flushAfterCallbacks()

        // The email should have been sent to the donor with message2's text
        expect(emailSendMock).toHaveBeenCalledOnce()
        const emailCall = emailSendMock.mock.calls[0][0] as { to: string; html: string }
        expect(emailCall.to).toBe('donor@example.com')
        expect(emailCall.html).toContain('This is the CORRECT message that should be emailed to the donor')
        expect(emailCall.html).not.toContain('I would love this paint for my bathroom!')
        expect(emailCall.html).not.toContain('Hey, is this paint still available?')
    })

    test('does not send email when messageId does not match any message for the paint', async () => {
        const db = mongoClient.db('paints')

        // Create donor
        const donorResult = await db.collection('personsWithEmails').insertOne({
            email: 'donor@example.com',
            secret: 'donor-secret-123',
            emailConfirmed: true,
        })

        // Create paint
        const paintResult = await db.collection('paintCans').insertOne({
            name: 'Ocean Blue',
            brand: 'Behr',
            emailRef: donorResult.insertedId,
            zipCode: '97201',
            postedOn: new Date(),
        })

        // Create a message for this paint
        const messageResult = await db.collection('messages').insertOne({
            paintId: paintResult.insertedId,
            text: 'Real message',
            emailConfirmed: false,
            secret: 'real-msg-secret',
        })

        // Call the page with wrong messageId but correct token for the real message
        // This simulates a mismatch scenario
        const fakeMessageId = new ObjectId()
        await ConfirmRecipientEmailPage(buildSearchParams({
            email: 'recipient@example.com',
            token: 'real-msg-secret',
            paintId: paintResult.insertedId.toString(),
            messageId: fakeMessageId.toString(),
        }))
        await flushAfterCallbacks()

        // No email should be sent because the aggregation returns empty
        expect(emailSendMock).not.toHaveBeenCalled()
    })

    test('does not send email when messageId belongs to a different paint', async () => {
        const db = mongoClient.db('paints')

        // Create donor
        const donorResult = await db.collection('personsWithEmails').insertOne({
            email: 'donor@example.com',
            secret: 'donor-secret-123',
            emailConfirmed: true,
        })

        // Create paint A
        const paintAResult = await db.collection('paintCans').insertOne({
            name: 'Ocean Blue',
            brand: 'Behr',
            emailRef: donorResult.insertedId,
            zipCode: '97201',
            postedOn: new Date(),
        })

        // Create paint B
        const paintBResult = await db.collection('paintCans').insertOne({
            name: 'Forest Green',
            brand: 'Sherwin Williams',
            emailRef: donorResult.insertedId,
            zipCode: '97201',
            postedOn: new Date(),
        })

        // Create message for paint A (so the findOneAndUpdate succeeds)
        const messageAResult = await db.collection('messages').insertOne({
            paintId: paintAResult.insertedId,
            text: 'Message for paint A',
            emailConfirmed: false,
            secret: 'msgA-secret-token',
        })

        // Create message for paint B
        const messageBResult = await db.collection('messages').insertOne({
            paintId: paintBResult.insertedId,
            text: 'Message for paint B',
            emailConfirmed: false,
            secret: 'msgB-secret-token',
        })

        // Call the page with paint A's ID but paint B's message ID
        // The findOneAndUpdate will fail because the token doesn't match
        await ConfirmRecipientEmailPage(buildSearchParams({
            email: 'recipient@example.com',
            token: 'msgA-secret-token',
            paintId: paintAResult.insertedId.toString(),
            messageId: messageBResult.insertedId.toString(),
        }))
        await flushAfterCallbacks()

        // No email should be sent — the aggregation won't find paint B's message under paint A
        expect(emailSendMock).not.toHaveBeenCalled()
    })
})
