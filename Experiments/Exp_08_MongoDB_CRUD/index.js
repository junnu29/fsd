import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";
const COLLECTION_NAME = "students";

async function runExperiment8() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB at", MONGO_URI);

    const db = client.db(DB_NAME);
    const students = db.collection(COLLECTION_NAME);

    // Clean only records from previous runs of this experiment tag so re-runs stay deterministic
    await students.deleteMany({ source: "exp8" });

    // 1. Insert 5 student records
    const fiveStudents = [
      { rollNo: 201, name: "Zaid Khan", age: 20, branch: "CSE", source: "exp8" },
      { rollNo: 202, name: "Aarav Sharma", age: 22, branch: "CSE", source: "exp8" },
      { rollNo: 203, name: "Priya Verma", age: 21, branch: "IT", source: "exp8" },
      { rollNo: 204, name: "Rohan Mehta", age: 19, branch: "ECE", source: "exp8" },
      { rollNo: 205, name: "Sneha Gupta", age: 23, branch: "CSE", source: "exp8" }
    ];

    const insertResult = await students.insertMany(fiveStudents);
    console.log(`\n1. Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 }, source: "exp8" }).toArray();
    console.log("\n2. Students older than 20:");
    console.table(olderThan20.map(({ rollNo, name, age, branch }) => ({ rollNo, name, age, branch })));

    // 3. Update a student's age using $set
    const updateResult = await students.updateOne(
      { rollNo: 201, source: "exp8" },
      { $set: { age: 21 } }
    );
    console.log(
      `\n3. Updated Zaid Khan's age to 21 using $set (matched: ${updateResult.matchedCount}, modified: ${updateResult.modifiedCount}).`
    );

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ rollNo: 204, source: "exp8" });
    console.log(`\n4. Deleted Rohan Mehta (deletedCount: ${deleteResult.deletedCount}).`);

    // Final state
    const remaining = await students.find({ source: "exp8" }).toArray();
    console.log("\nFinal studentDB.students records (Exp 8):");
    console.table(remaining.map(({ rollNo, name, age, branch }) => ({ rollNo, name, age, branch })));
  } catch (error) {
    console.error("Experiment 8 error:", error);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

runExperiment8();
