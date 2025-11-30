// Load environment variables FIRST before any imports
import { config } from 'dotenv';
import { resolve } from 'path';
config({ path: resolve(process.cwd(), '.env.local') });

import mongoose from 'mongoose';
import connectDB from '../lib/db';
import { Restaurant } from '../lib/models/Restaurant';
import { User } from '../lib/models/User';
import { MenuCategory } from '../lib/models/MenuCategory';
import { MenuItem } from '../lib/models/MenuItem';
import { hashPassword } from '../lib/auth';

async function seed() {
	try {
		console.log('🌱 Starting seed...');
		console.log(
			'🔗 MongoDB URI:',
			process.env.MONGODB_URI ? 'Set ✓' : 'Missing ✗'
		);

		// Connect to database
		await connectDB();
		console.log('✅ Connected to database');

		// Always check/create platform admin
		const existingAdmin = await User.findOne({ email: 'admin@savora.com' });
		if (!existingAdmin) {
			const adminPasswordHash = await hashPassword('admin123');
			await User.create({
				name: 'Platform Admin',
				email: 'admin@savora.com',
				passwordHash: adminPasswordHash,
				role: 'admin',
			});
			console.log('✅ Created platform admin user: admin@savora.com');
			console.log('   Password: admin123');
		} else {
			console.log('ℹ️  Platform admin already exists: admin@savora.com');
		}

		// Check if restaurant already exists
		const existingRestaurant = await Restaurant.findOne({
			slug: 'demo-restaurant',
		});
		if (existingRestaurant) {
			console.log(
				'⚠️  Restaurant with slug "demo-restaurant" already exists. Skipping restaurant creation.'
			);
			console.log('\n📋 Platform Admin Credentials:');
			console.log('   Email: admin@savora.com');
			console.log('   Password: admin123');
			console.log('   Dashboard: http://localhost:3000/admin');
			await mongoose.connection.close();
			process.exit(0);
		}

		// Create restaurant
		const restaurant = await Restaurant.create({
			name: 'Demo Restaurant',
			slug: 'demo-restaurant',
			tagline: 'Fresh, Delicious, Made with Love',
			description:
				'Welcome to Demo Restaurant! We serve fresh, delicious meals made with the finest ingredients and a whole lot of love. Our menu features a variety of dishes inspired by flavors from around the world.',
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

		console.log('✅ Created restaurant:', restaurant.name);

		// Create admin user
		const passwordHash = await hashPassword('admin123');
		const adminUser = await User.create({
			name: 'Admin User',
			email: 'admin@demorestaurant.com',
			passwordHash,
			role: 'owner',
			restaurantId: restaurant._id,
		});

		console.log('✅ Created restaurant owner user:', adminUser.email);
		console.log('   Password: admin123');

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

		console.log('✅ Created menu categories');

		// Create sample menu items
		const menuItems = [
			{
				restaurantId: restaurant._id,
				categoryId: appetizers._id,
				name: 'Caesar Salad',
				description:
					'Fresh romaine lettuce with Caesar dressing, croutons, and parmesan cheese',
				price: 12.99,
				tags: ['vegetarian'],
				isAvailable: true,
				isFeatured: true,
			},
			{
				restaurantId: restaurant._id,
				categoryId: appetizers._id,
				name: 'Bruschetta',
				description:
					'Toasted bread topped with fresh tomatoes, basil, and mozzarella',
				price: 10.99,
				tags: ['vegetarian'],
				isAvailable: true,
				isFeatured: false,
			},
			{
				restaurantId: restaurant._id,
				categoryId: mains._id,
				name: 'Grilled Salmon',
				description:
					'Fresh Atlantic salmon grilled to perfection, served with vegetables and rice',
				price: 24.99,
				tags: ['gluten-free'],
				isAvailable: true,
				isFeatured: true,
			},
			{
				restaurantId: restaurant._id,
				categoryId: mains._id,
				name: 'Beef Burger',
				description:
					'Juicy beef patty with lettuce, tomato, onion, and our special sauce',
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
				description:
					'Warm chocolate cake with a molten center, served with vanilla ice cream',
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
		console.log('✅ Created sample menu items');

		console.log('\n🎉 Seed completed successfully!');
		console.log('\n📋 Summary:');
		console.log(`   Restaurant: ${restaurant.name}`);
		console.log(`   Slug: ${restaurant.slug}`);
		console.log(`   URL: http://localhost:3000/${restaurant.slug}`);
		console.log('\n👤 Restaurant Owner:');
		console.log(`   Email: ${adminUser.email}`);
		console.log(`   Password: admin123`);
		console.log(`   Dashboard: http://localhost:3000/dashboard`);
		console.log('\n👤 Platform Admin:');
		console.log(`   Email: admin@savora.com`);
		console.log(`   Password: admin123`);
		console.log(`   Dashboard: http://localhost:3000/admin`);
		console.log('\n⚠️  Please change passwords after first login!');

		await mongoose.connection.close();
		process.exit(0);
	} catch (error) {
		console.error('❌ Error seeding database:', error);
		if (mongoose.connection.readyState === 1) {
			await mongoose.connection.close();
		}
		process.exit(1);
	}
}

seed();
