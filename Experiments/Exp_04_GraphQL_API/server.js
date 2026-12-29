const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
    semester: Int!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, branch: String!, semester: Int!): Student!
    updateStudent(id: ID!, name: String, branch: String, semester: Int): Student
    deleteStudent(id: ID!): Boolean!
  }
`);

let nextId = 4;
const studentStore = [
  { id: "1", name: "Zaid", branch: "CSE", semester: 3 },
  { id: "2", name: "Rahul", branch: "CSE", semester: 3 },
  { id: "3", name: "Aman", branch: "IT", semester: 3 }
];

const root = {
  hello: () => "Hello from Experiment 4 GraphQL API!",
  students: () => studentStore,
  student: ({ id }) => studentStore.find((s) => s.id === String(id)) || null,
  addStudent: ({ name, branch, semester }) => {
    const newStudent = {
      id: String(nextId++),
      name,
      branch,
      semester
    };
    studentStore.push(newStudent);
    return newStudent;
  },
  updateStudent: ({ id, name, branch, semester }) => {
    const student = studentStore.find((s) => s.id === String(id));
    if (!student) return null;
    if (name !== undefined) student.name = name;
    if (branch !== undefined) student.branch = branch;
    if (semester !== undefined) student.semester = semester;
    return student;
  },
  deleteStudent: ({ id }) => {
    const index = studentStore.findIndex((s) => s.id === String(id));
    if (index === -1) return false;
    studentStore.splice(index, 1);
    return true;
  }
};

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Experiment 4 GraphQL API is running",
    graphqlEndpoint: "/graphql"
  });
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
  })
);

const PORT = Number(process.env.PORT) || 3004;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
  });
}

module.exports = app;
