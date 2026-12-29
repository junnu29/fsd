EXPERIMENT 7  :

test> use studentDB
switched to db studentDB
studentDB> db.createCollection("students")
{ ok: 1 }
studentDB> show dbs
admin      40.00 KiB
config     48.00 KiB
local      68.00 KiB
studentDB   8.00 KiB
studentDB> db
studentDB
studentDB> show collections
students
studentDB> db.students.insertMany([
|     {
|         rollNo: 101,
|         name: "Zaid",
|         branch: "CSE",
|         semester: 3
|     },
|     {
|         rollNo: 102,
|         name: "Rahul",
|         branch: "CSE",
|         semester: 3
|     },
|     {
|         rollNo: 103,
|         name: "Aman",
|         branch: "IT",
|         semester: 3
|     }
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b002103992fb1eb1f3d5bf2'),
    '1': ObjectId('6b002103992fb1eb1f3d5bf3'),
    '2': ObjectId('6b002103992fb1eb1f3d5bf4')
  }
}
studentDB> db.students.find()
[
  {
    _id: ObjectId('6b002103992fb1eb1f3d5bf2'),
    rollNo: 101,
    name: 'Zaid',
    branch: 'CSE',
    semester: 3
  },
  {
    _id: ObjectId('6b002103992fb1eb1f3d5bf3'),
    rollNo: 102,
    name: 'Rahul',
    branch: 'CSE',
    semester: 3
  },
  {
    _id: ObjectId('6b002103992fb1eb1f3d5bf4'),
    rollNo: 103,
    name: 'Aman',
    branch: 'IT',
    semester: 3
  }
]
studentDB>