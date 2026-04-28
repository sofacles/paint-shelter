require('dotenv').config();
const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

async function main() {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error('MONGO_URI is not set');

    const raw = fs.readFileSync(
        path.resolve(__dirname, '../dump/zipCodeCentroids.json'),
        'utf8'
    );
    const zipCodes = JSON.parse(raw);

    const docs = zipCodes.map(({ zip, lat, long: lng }) => ({
        zip,
        lat: parseFloat(lat),
        lng: parseFloat(lng),
    }));

    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db('paints');
        const collection = db.collection('postalCode');

        await collection.drop().catch(() => { }); // clear if exists
        const result = await collection.insertMany(docs);
        console.log(`Inserted ${result.insertedCount} postal codes.`);

        await collection.createIndex({ zip: 1 }, { unique: true });
        console.log('Index created on zip field.');
    } finally {
        await client.close();
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
