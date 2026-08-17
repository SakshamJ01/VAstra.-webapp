import mongoose from 'mongoose';

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) { console.warn('MONGODB_URI is not configured; API will start without a database connection.'); return; }
  try { await mongoose.connect(uri); console.info('MongoDB connected.'); }
  catch (error) { console.error('MongoDB connection failed:', error instanceof Error ? error.message : error); }
}
