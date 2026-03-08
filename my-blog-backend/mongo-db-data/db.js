import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

let db;

async function connectToDb(cb) {
  const client = new MongoClient(
    `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@${process.env.MONGODB_CLUSTER}.mongodb.net/${process.env.MONGODB_DBNAME}?retryWrites=true&w=majority`,
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      tls: true,
    }
  );

  try {
    await client.connect();
    db = client.db(process.env.MONGODB_DBNAME);
    cb(); // callback to start server
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
  }
}

export { db, connectToDb };
