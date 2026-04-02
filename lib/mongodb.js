import { MongoClient } from 'mongodb';

const options = {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 10000,
};

function getClientPromise() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>')) return null;

  if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }

  const client = new MongoClient(uri, options);
  return client.connect();
}

export async function getDb() {
  const promise = getClientPromise();
  if (!promise) throw new Error('MONGODB_URI is not configured. Please update .env.local');
  const client = await promise;
  return client.db('curator_portfolio');
}
