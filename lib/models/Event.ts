import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEvent extends Document {
  restaurantId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  date: Date;
  time: string;
  imageUrl?: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    title: { type: String, required: true },
    description: String,
    date: { type: Date, required: true },
    time: { type: String, required: true },
    imageUrl: String,
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Event: Model<IEvent> = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

