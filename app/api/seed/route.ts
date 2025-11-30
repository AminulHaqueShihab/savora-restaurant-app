import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';
import { User } from '@/lib/models/User';
import { MenuCategory } from '@/lib/models/MenuCategory';
import { MenuItem } from '@/lib/models/MenuItem';
import { hashPassword } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    // Check if restaurant already exists
    const existingRestaurant = await Restaurant.findOne({ slug: 'demo-restaurant' });
    if (existingRestaurant) {
      return NextResponse.json(
        { error: 'Restaurant with slug "demo-restaurant" already exists' },
        { status: 400 }
      );
    }

    // Create restaurant
    const restaurant = await Restaurant.create({
      name: 'Demo Restaurant',
      slug: 'demo-restaurant',
      tagline: 'Fresh, Delicious, Made with Love',
      description:
        'Welcome to Demo Restaurant! We serve fresh, delicious meals made with the finest ingredients and a whole lot of love.',
      address: '123 Main Street, City, State 12345',
      phone: '+1 (555) 123-4567',
      email: 'info@demorestaurant.com',
      openingHours: {
        monday: { open: '11:00', close: '22:00', isClosed: false },
        tuesday: { open: '11:00', close: '22:00', isClosed: false },
        wednesday: { open: '11:00', close: '22:00', isClosed: false },
        thursday: { open: '11:00', close: '22:00', isClosed: false },
        friday: { open: '11:00', close: '23:00', isClosed: false },
        saturday: { open: '10:00', close: '23:00', isClosed: false },
        sunday: { open: '10:00', close: '21:00', isClosed: false },
      },
      socialLinks: {
        facebook: 'https://facebook.com/demorestaurant',
        instagram: 'https://instagram.com/demorestaurant',
        twitter: 'https://twitter.com/demorestaurant',
      },
      seo: {
        defaultTitle: 'Demo Restaurant - Fresh, Delicious, Made with Love',
        defaultDescription:
          'Welcome to Demo Restaurant! We serve fresh, delicious meals made with the finest ingredients.',
      },
      theme: {
        primary: '#F8BBD9',
        secondary: '#B8E6B8',
        accent: '#FFD9B3',
        background: '#FFF9F5',
        text: '#2D3748',
      },
      featureFlags: {
        reservationsEnabled: true,
        orderingEnabled: true,
        eventsEnabled: true,
        giftCardsEnabled: false,
        merchEnabled: false,
        reviewsEnabled: true,
        newsletterEnabled: true,
        loyaltyEnabled: false,
        pressEnabled: false,
        blogEnabled: false,
      },
    });

    // Create admin user
    const passwordHash = await hashPassword('admin123');
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@demorestaurant.com',
      passwordHash,
      role: 'owner',
      restaurantId: restaurant._id,
    });

    // Create menu categories
    const appetizers = await MenuCategory.create({
      restaurantId: restaurant._id,
      name: 'Appetizers',
      description: 'Start your meal with our delicious appetizers',
      sortOrder: 1,
      isVisible: true,
    });

    const mains = await MenuCategory.create({
      restaurantId: restaurant._id,
      name: 'Main Courses',
      description: 'Our signature main dishes',
      sortOrder: 2,
      isVisible: true,
    });

    const desserts = await MenuCategory.create({
      restaurantId: restaurant._id,
      name: 'Desserts',
      description: 'Sweet endings to your meal',
      sortOrder: 3,
      isVisible: true,
    });

    const beverages = await MenuCategory.create({
      restaurantId: restaurant._id,
      name: 'Beverages',
      description: 'Refreshing drinks',
      sortOrder: 4,
      isVisible: true,
    });

    // Create sample menu items
    const menuItems = [
      {
        restaurantId: restaurant._id,
        categoryId: appetizers._id,
        name: 'Caesar Salad',
        description: 'Fresh romaine lettuce with Caesar dressing, croutons, and parmesan cheese',
        price: 12.99,
        tags: ['vegetarian'],
        isAvailable: true,
        isFeatured: true,
      },
      {
        restaurantId: restaurant._id,
        categoryId: appetizers._id,
        name: 'Bruschetta',
        description: 'Toasted bread topped with fresh tomatoes, basil, and mozzarella',
        price: 10.99,
        tags: ['vegetarian'],
        isAvailable: true,
        isFeatured: false,
      },
      {
        restaurantId: restaurant._id,
        categoryId: mains._id,
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon grilled to perfection, served with vegetables and rice',
        price: 24.99,
        tags: ['gluten-free'],
        isAvailable: true,
        isFeatured: true,
      },
      {
        restaurantId: restaurant._id,
        categoryId: mains._id,
        name: 'Beef Burger',
        description: 'Juicy beef patty with lettuce, tomato, onion, and our special sauce',
        price: 16.99,
        tags: [],
        isAvailable: true,
        isFeatured: true,
      },
      {
        restaurantId: restaurant._id,
        categoryId: mains._id,
        name: 'Vegetarian Pasta',
        description: 'Fresh pasta with seasonal vegetables in a creamy sauce',
        price: 18.99,
        tags: ['vegetarian'],
        isAvailable: true,
        isFeatured: false,
      },
      {
        restaurantId: restaurant._id,
        categoryId: desserts._id,
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a molten center, served with vanilla ice cream',
        price: 8.99,
        tags: ['vegetarian'],
        isAvailable: true,
        isFeatured: true,
      },
      {
        restaurantId: restaurant._id,
        categoryId: desserts._id,
        name: 'Cheesecake',
        description: 'Classic New York style cheesecake with berry compote',
        price: 7.99,
        tags: ['vegetarian'],
        isAvailable: true,
        isFeatured: false,
      },
      {
        restaurantId: restaurant._id,
        categoryId: beverages._id,
        name: 'Fresh Lemonade',
        description: 'Freshly squeezed lemonade',
        price: 4.99,
        tags: ['vegetarian', 'vegan'],
        isAvailable: true,
        isFeatured: false,
      },
      {
        restaurantId: restaurant._id,
        categoryId: beverages._id,
        name: 'Iced Coffee',
        description: 'Cold brew coffee with ice',
        price: 5.99,
        tags: ['vegetarian', 'vegan'],
        isAvailable: true,
        isFeatured: false,
      },
    ];

    await MenuItem.insertMany(menuItems);

    return NextResponse.json({
      success: true,
      message: 'Restaurant and admin user created successfully',
      restaurant: {
        name: restaurant.name,
        slug: restaurant.slug,
        url: `/${restaurant.slug}`,
      },
      admin: {
        email: adminUser.email,
        password: 'admin123',
        loginUrl: '/login',
      },
    });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

