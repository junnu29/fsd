import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";
const COLLECTION_NAME = "students";

async function createStudentDatabase() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB successfully.");

    const database = client.db(DB_NAME);
    const existingCollections = await database
      .listCollections({ name: COLLECTION_NAME }, { nameOnly: true })
      .toArray();

    if (existingCollections.length === 0) {
      await database.createCollection(COLLECTION_NAME);
      console.log(`Collection "${COLLECTION_NAME}" created.`);
    } else {
      console.log(`Collection "${COLLECTION_NAME}" already exists.`);
    }

    console.log(`Database: ${DB_NAME}`);
    const collections = await database.listCollections().toArray();
    console.log("Collections:", collections.map(item => item.name));
  } catch (error) {
    console.error("MongoDB setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

createStudentDatabase();
