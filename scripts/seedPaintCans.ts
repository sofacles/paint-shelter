import { MongoClient } from "mongodb";
import { readFileSync } from "fs";
import { resolve } from "path";

const uri = process.env.MONGO_URI ?? "mongodb://adminUserName:Gv98Rc28qkC@localhost:27017/?authSource=admin";
const DB_NAME = "paints";
const COLLECTION_NAME = "paintCans";

async function seed() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    // Load the JSON export
    const jsonPath = resolve(
      __dirname,
      "../../take-this-paint/server/data/paints.paintCans.json"
    );
    const raw = readFileSync(jsonPath, "utf-8");
    const docs = JSON.parse(raw);

    // Convert MongoDB Extended JSON fields ($oid, $date) to native types
    const cleaned = docs.map((doc: any) => ({
      ...doc,
      _id: undefined, // let MongoDB assign new _ids
      postedOn: doc.postedOn?.$date
        ? new Date(doc.postedOn.$date)
        : doc.postedOn,
      emailRef: doc.emailRef?.$oid ?? doc.emailRef,
    }));

    // Remove the undefined _id so MongoDB auto-generates
    cleaned.forEach((doc: any) => delete doc._id);

    const result = await collection.insertMany(cleaned);
    console.log(`Inserted ${result.insertedCount} paint cans into ${DB_NAME}.${COLLECTION_NAME}`);
  } finally {
    await client.close();
  }
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
