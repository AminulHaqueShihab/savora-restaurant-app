import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISubscriber extends Document {
  restaurantId: mongoose.Types.ObjectId;
  email: string;
  createdAt: Date;
}

const SubscriberSchema = new Schema<ISubscriber>(
  {
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    email: { type: String, required: true, lowercase: true },
  },
  { timestamps: true }
);

SubscriberSchema.index({ restaurantId: 1, email: 1 }, { unique: true });

export const Subscriber: Model<ISubscriber> =
  mongoose.models.Subscriber || mongoose.model<ISubscriber>('Subscriber', SubscriberSchema);

