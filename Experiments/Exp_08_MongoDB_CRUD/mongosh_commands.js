// Run with: mongosh --file mongosh_commands.js
const dbRef = db.getSiblingDB("studentDB");

// 1. Insert 5 student records
dbRef.students.insertMany([
  { rollNo: 301, name: "Zaid Khan", age: 20, branch: "CSE" },
  { rollNo: 302, name: "Aarav Sharma", age: 22, branch: "CSE" },
  { rollNo: 303, name: "Priya Verma", age: 21, branch: "IT" },
  { rollNo: 304, name: "Rohan Mehta", age: 19, branch: "ECE" },
  { rollNo: 305, name: "Sneha Gupta", age: 23, branch: "CSE" }
]);

// 2. Find all students older than 20
print("Students older than 20:");
printjson(dbRef.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
dbRef.students.updateOne({ rollNo: 301 }, { $set: { age: 21 } });

// 4. Delete one student
dbRef.students.deleteOne({ rollNo: 304 });

print("Remaining students:");
printjson(dbRef.students.find().toArray());
