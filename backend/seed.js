
const { MongoClient } = require("mongodb");

const URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const client = new MongoClient(URI);

// You will understand this boilerplate in session 6.
// For now, your job is to fill in the seven TODOs below.

async function main() {
  await client.connect();
  const users = client.db("blog_db").collection("users");

  await users.deleteMany({});

  // TODO 1: insert a user with an embedded address object.
  await users.insertOne({
    name: "Alice",
    address: {
      city: "Paris",
      country: "France"
    }
  });

  // TODO 2: insert a user with a skills array containing at least 3 items.
  await users.insertOne({
    name: "Bob",
    skills: ["JavaScript", "Node.js", "MongoDB"]
  });

  // TODO 3: insert at least 5 users in a single call.
  await users.insertMany([
    {
      name: "Charlie",
      address: { city: "Lyon", country: "France" },
      skills: ["Python", "SQL"]
    },
    {
      name: "Diana",
      address: { city: "Berlin", country: "Germany" },
      skills: ["HTML", "CSS"]
    },
    {
      name: "Ethan",
      address: { city: "Marseille", country: "France" }
    },
    {
      name: "Fatima",
      address: { city: "Madrid", country: "Spain" },
      skills: ["React"]
    },
    {
      name: "George",
      address: { city: "Rome", country: "Italy" }
    }
  ]);

  // TODO 4: retrieve all documents and log each user's name.
  const allUsers = await users.find().toArray();
  allUsers.forEach(user => console.log(user.name));

  // TODO 5: use dot notation to find the user whose address.city is "Paris".
  const parisUser = await users.findOne({ "address.city": "Paris" });
  console.log("User in Paris:", parisUser);

  // TODO 6: find all users whose address.country is "France".
  const frenchUsers = await users.find({ "address.country": "France" }).toArray();
  frenchUsers.forEach(user => console.log(user.name));

  // TODO 7: find all users who have a skills field.
  const skilledUsers = await users.find({ skills: { $exists: true } }).toArray();
  skilledUsers.forEach(user => console.log(user.name));

  await client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
