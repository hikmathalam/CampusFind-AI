import mongoose from 'mongoose';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

let cached = global.mongooseCache;

if (!cached) {
  cached = global.mongooseCache = { conn: null, promise: null };
}

export function isDatabaseConfigured(): boolean {
  const uri = process.env.MONGODB_URI;
  return Boolean(uri && uri.trim().length > 0 && !uri.includes('placeholder'));
}

export function isMockMode(): boolean {
  const mockFlag = process.env.USE_MOCK_DATA;
  if (mockFlag === 'true') return true;
  if (mockFlag === 'false') return false;
  return !isDatabaseConfigured();
}

export async function connectToDatabase(): Promise<{ isConnected: boolean; isMock: boolean; client?: typeof mongoose }> {
  if (isMockMode()) {
    return { isConnected: false, isMock: true };
  }

  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    return { isConnected: false, isMock: true };
  }

  if (cached!.conn) {
    return { isConnected: true, isMock: false, client: cached!.conn };
  }

  if (!cached!.promise) {
    const opts = {
      bufferCommands: false,
      dbName: process.env.MONGODB_DB || 'campusfind_ai',
    };

    cached!.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      return mongooseInstance;
    }).catch((err) => {
      console.warn('MongoDB connection error, falling back to mock mode:', err.message);
      cached!.promise = null;
      return null as unknown as typeof mongoose;
    });
  }

  try {
    cached!.conn = await cached!.promise;
    if (!cached!.conn) {
      return { isConnected: false, isMock: true };
    }
    return { isConnected: true, isMock: false, client: cached!.conn };
  } catch (e) {
    cached!.promise = null;
    return { isConnected: false, isMock: true };
  }
}

export default connectToDatabase;
