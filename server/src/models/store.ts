import mongoose, { Schema, Document } from 'mongoose';

export interface IStore extends Document {
  city: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

const StoreSchema = new Schema(
  {
    city: { type: String, required: true, index: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    hours: { type: String, required: true },
    mapUrl: { type: String, required: true },
  },
  { timestamps: true }
);

export const Store = mongoose.models.Store || mongoose.model<IStore>('Store', StoreSchema);
