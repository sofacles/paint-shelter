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
    console.log(`Here in dbAccess, the mongo uri is ${uri}`)
    client = new MongoClient(uri || '')
    mongoClientConnection = client.connect()
}

export default mongoClientConnection
