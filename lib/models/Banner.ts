import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBanner extends Document {
  restaurantId: mongoose.Types.ObjectId;
  type: 'hero' | 'promo' | 'secondary';
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
  activeFrom?: Date;
  activeTo?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BannerSchema = new Schema<IBanner>(
  {
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    type: { type: String, enum: ['hero', 'promo', 'secondary'], required: true },
    title: { type: String, required: true },
    subtitle: String,
    ctaLabel: String,
    ctaUrl: String,
    imageUrl: String,
    videoUrl: String,
    activeFrom: Date,
    activeTo: Date,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Banner: Model<IBanner> = mongoose.models.Banner || mongoose.model<IBanner>('Banner', BannerSchema);

