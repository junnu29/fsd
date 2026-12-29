import { MongoClient } from "mongodb";

const url = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const dbName = "studentDB";
const collectionName = "students";

async function setupDatabase() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    console.log("Connected to MongoDB:", url);

    const db = client.db(dbName);
    const existing = await db.listCollections({ name: collectionName }).toArray();

    if (existing.length === 0) {
      await db.createCollection(collectionName);
      console.log(`Created collection '${collectionName}' in database '${dbName}'.`);
    } else {
      console.log(`Collection '${collectionName}' already exists in database '${dbName}'.`);
    }

    const collections = await db.listCollections().toArray();
    console.log(
      `Collections in ${dbName}:`,
      collections.map((c) => c.name)
    );
  } catch (error) {
    console.error("MongoDB connection/setup failed:", error);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

setupDatabase();
