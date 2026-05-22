// lib/dbAccess.ts
import { MongoClient } from 'mongodb'
import dotEnv from "dotenv";

dotEnv.config();


const uri = process.env.MONGO_URI;

let client: MongoClient
let mongoClientConnection: Promise<MongoClient>

if (process.env.NODE_ENV === 'development') {
    // In dev, preserve client across hot reloads
    if (!(global as any)._mongoClientConnection) {
        client = new MongoClient(uri || '')
        const promise = client.connect()
        // Clear the cache if connection fails so the next request can retry
        promise.catch((ex) => {
            console.error("About to log the exception in MongoDB connection")
            console.error(JSON.stringify(ex, Object.getOwnPropertyNames(ex)));
            (global as any)._mongoClientConnection = undefined
        })
            ; (global as any)._mongoClientConnection = promise
    }
    mongoClientConnection = (global as any)._mongoClientConnection
} else {
    // In production on Vercel, cache the connection promise so it survives
    // across requests within the same serverless function instance,
    // and clear on failure so the next request retries
    if (!(globalThis as any)._mongoClientConnection) {
        client = new MongoClient(uri || '', {
            serverSelectionTimeoutMS: 5000,   // 
            connectTimeoutMS: 10000,
            maxPoolSize: 10,
        })
        const promise = client.connect()
        promise.catch((ex) => {
            console.error("MongoDB connection failed in production")
            console.error(JSON.stringify(ex, Object.getOwnPropertyNames(ex)));
            (globalThis as any)._mongoClientConnection = undefined
        })
            ; (globalThis as any)._mongoClientConnection = promise
    }
    mongoClientConnection = (globalThis as any)._mongoClientConnection
}

export default mongoClientConnection
