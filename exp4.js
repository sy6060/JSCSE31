const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL schema
const schema = buildSchema(`
    type Student {
        id: Int
        name: String
        course: String
    }

    type Query {
        hello: String
        student(id: Int!): Student
    }
`);

// Sample data
const students = [
    { id: 1, name: "Rahul", course: "CSE" },
    { id: 2, name: "Priya", course: "IT" }
];

// Define resolver functions
const root = {
    hello: () => {
        return "Welcome to GraphQL API!";
    },

    student: ({ id }) => {
        return students.find(s => s.id === id);
    }
};

// Configure GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000/graphql');
});