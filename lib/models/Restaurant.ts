import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  fontFamily?: string;
}

export interface IFeatureFlags {
  reservationsEnabled: boolean;
  orderingEnabled: boolean;
  eventsEnabled: boolean;
  giftCardsEnabled: boolean;
  merchEnabled: boolean;
  reviewsEnabled: boolean;
  newsletterEnabled: boolean;
  loyaltyEnabled: boolean;
  pressEnabled: boolean;
  blogEnabled: boolean;
}

export interface ISocialLinks {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  twitter?: string;
}

export interface IOpeningHours {
  [key: string]: {
    open: string;
    close: string;
    isClosed: boolean;
  };
}

export interface IRestaurant extends Document {
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  logoUrl?: string;
  faviconUrl?: string;
  address?: string;
  phone?: string;
  email?: string;
  openingHours: IOpeningHours;
  socialLinks: ISocialLinks;
  seo: {
    defaultTitle?: string;
    defaultDescription?: string;
    ogImage?: string;
  };
  theme: ITheme;
  featureFlags: IFeatureFlags;
  createdAt: Date;
  updatedAt: Date;
}

const OpeningHoursSchema = new Schema(
  {
    open: String,
    close: String,
    isClosed: Boolean,
  },
  { _id: false }
);

const SocialLinksSchema = new Schema(
  {
    facebook: String,
    instagram: String,
    tiktok: String,
    twitter: String,
  },
  { _id: false }
);

const ThemeSchema = new Schema(
  {
    primary: { type: String, default: '#F8BBD9' },
    secondary: { type: String, default: '#B8E6B8' },
    accent: { type: String, default: '#FFD9B3' },
    background: { type: String, default: '#FFF9F5' },
    text: { type: String, default: '#2D3748' },
    fontFamily: String,
  },
  { _id: false }
);

const FeatureFlagsSchema = new Schema(
  {
    reservationsEnabled: { type: Boolean, default: true },
    orderingEnabled: { type: Boolean, default: true },
    eventsEnabled: { type: Boolean, default: false },
    giftCardsEnabled: { type: Boolean, default: false },
    merchEnabled: { type: Boolean, default: false },
    reviewsEnabled: { type: Boolean, default: true },
    newsletterEnabled: { type: Boolean, default: true },
    loyaltyEnabled: { type: Boolean, default: false },
    pressEnabled: { type: Boolean, default: false },
    blogEnabled: { type: Boolean, default: false },
  },
  { _id: false }
);

const RestaurantSchema = new Schema<IRestaurant>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    tagline: String,
    description: String,
    logoUrl: String,
    faviconUrl: String,
    address: String,
    phone: String,
    email: String,
    openingHours: {
      type: Map,
      of: OpeningHoursSchema,
      default: {},
    },
    socialLinks: { type: SocialLinksSchema, default: {} },
    seo: {
      defaultTitle: String,
      defaultDescription: String,
      ogImage: String,
    },
    theme: { type: ThemeSchema, default: {} },
    featureFlags: { type: FeatureFlagsSchema, default: {} },
  },
  { timestamps: true }
);

export const Restaurant: Model<IRestaurant> =
  mongoose.models.Restaurant || mongoose.model<IRestaurant>('Restaurant', RestaurantSchema);

