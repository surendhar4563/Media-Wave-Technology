import mongoose, { type Mongoose } from "mongoose";

export class DatabaseConfigError extends Error {
  constructor(
    message = "Database connection is not configured. Set MONGODB_URI in your environment."
  ) {
    super(message);
    this.name = "DatabaseConfigError";
  }
}

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  var __mwMongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.__mwMongooseCache ?? {
  conn: null,
  promise: null,
};

if (!globalThis.__mwMongooseCache) {
  globalThis.__mwMongooseCache = cached;
}

export async function connectToDatabase(): Promise<Mongoose> {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new DatabaseConfigError();
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    const dbName = process.env.MONGODB_DB_NAME?.trim() || undefined;
    cached.promise = mongoose
      .connect(uri, {
        dbName,
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((instance) => {
        cached.conn = instance;
        return instance;
      })
      .catch((error) => {
        cached.promise = null;
        cached.conn = null;
        throw error;
      });
  }

  return cached.promise;
}
