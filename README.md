# Savora - Multi-Tenant Restaurant Website Template

A comprehensive, multi-tenant restaurant website template built with Next.js, MongoDB, Redux Toolkit, and shadcn/ui.

## Features

- 🏪 **Multi-Tenant Architecture** - Each restaurant has its own slug and settings
- 🎨 **Customizable Themes** - Pastel color palette with full theme customization
- 🚩 **Feature Flags** - Toggle features per restaurant (reservations, ordering, events, etc.)
- 📱 **Responsive Design** - Mobile-first, fully responsive UI
- 🛒 **Online Ordering** - Complete cart and checkout flow
- 📅 **Reservations** - Table reservation system
- 📊 **Admin Dashboard** - Comprehensive management interface
- 🔐 **Role-Based Auth** - Owner and staff roles

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **State Management**: Redux Toolkit
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd savora
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/savora
```

For MongoDB Atlas, use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/savora?retryWrites=true&w=majority
```

4. Seed the database with a demo restaurant:
```bash
npm run seed
```

This will create:
- A demo restaurant with slug `demo-restaurant`
- An admin user (email: `admin@demorestaurant.com`, password: `admin123`)
- Sample menu categories and items

Alternatively, you can use the API endpoint:
```bash
curl -X POST http://localhost:3000/api/seed
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quick Start

After seeding, you can:
- Visit the demo restaurant at: [http://localhost:3000/demo-restaurant](http://localhost:3000/demo-restaurant)
- Login to restaurant dashboard at: [http://localhost:3000/login](http://localhost:3000/login)
  - Email: `admin@demorestaurant.com`
  - Password: `admin123`
  - Redirects to: `/dashboard`
- Login to admin dashboard at: [http://localhost:3000/login](http://localhost:3000/login)
  - Email: `admin@savora.com`
  - Password: `admin123`
  - Redirects to: `/admin`

## Project Structure

```
/app
  /(public)/[restaurantSlug]    # Public restaurant pages
  /(dashboard)/dashboard         # Admin dashboard
  /(auth)                        # Authentication pages
  /api                           # API routes
/components
  /features                      # Feature-specific components
  /layout                        # Layout components
  /providers                     # Context providers
  /ui                            # shadcn/ui components
/lib
  /models                        # MongoDB models
  /contexts                      # React contexts
  /auth.ts                       # Authentication utilities
  /db.ts                         # Database connection
/store
  /slices                        # Redux slices
  store.ts                       # Redux store
```

## Data Models

- **User** - Authentication and authorization
- **Restaurant** - Restaurant settings, theme, feature flags
- **MenuCategory** - Menu organization
- **MenuItem** - Individual menu items
- **Banner** - Homepage banners
- **Reservation** - Table reservations
- **Order** - Customer orders
- **Event** - Restaurant events
- **Testimonial** - Customer reviews
- **Subscriber** - Newsletter subscribers
- **ContactMessage** - Contact form submissions

## Public Routes

- `/[restaurantSlug]` - Homepage
- `/[restaurantSlug]/menu` - Menu page
- `/[restaurantSlug]/about` - About page
- `/[restaurantSlug]/reservations` - Reservations (if enabled)
- `/[restaurantSlug]/events` - Events (if enabled)
- `/[restaurantSlug]/contact` - Contact page
- `/[restaurantSlug]/order` - Ordering page
- `/[restaurantSlug]/cart` - Shopping cart
- `/[restaurantSlug]/checkout` - Checkout

## Dashboard Routes

- `/dashboard` - Dashboard home
- `/dashboard/settings` - Restaurant settings
- `/dashboard/theme` - Theme customization
- `/dashboard/features` - Feature flags
- `/dashboard/menu` - Menu management
- `/dashboard/banners` - Banner management
- `/dashboard/reservations` - Reservation management
- `/dashboard/orders` - Order management
- `/dashboard/events` - Event management
- `/dashboard/testimonials` - Testimonial management
- `/dashboard/subscribers` - Subscriber list
- `/dashboard/messages` - Contact messages

## Authentication

Login at `/login` with owner/staff credentials. The dashboard is protected and requires authentication.

## Feature Flags

Each restaurant can enable/disable:
- Reservations
- Online Ordering
- Events
- Gift Cards
- Merchandise Shop
- Reviews & Testimonials
- Newsletter
- Loyalty Program
- Press & Media
- Blog

## Theme Customization

Restaurants can customize:
- Primary, secondary, and accent colors
- Background and text colors
- Font family (coming soon)

## Development

### Adding a New Feature

1. Create the data model in `/lib/models`
2. Add API routes in `/app/api`
3. Create dashboard pages in `/app/(dashboard)/dashboard`
4. Add public pages if needed in `/app/(public)/[restaurantSlug]`
5. Update feature flags if it should be toggleable

### Styling

The project uses a pastel color palette by default. Colors can be customized per restaurant through the dashboard.

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
