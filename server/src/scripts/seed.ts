import { connectDatabase } from '../config/database';
import Product from '../models/Product';

const seedProducts = [
  {
    name: 'Red Apple',
    price: 40,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Fruits',
    stock: 50,
    description: 'Fresh red apples, crisp and sweet',
  },
  {
    name: 'Banana Bunch',
    price: 30,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Fruits',
    stock: 100,
    description: 'Ripe yellow bananas, perfect for snacking',
  },
  {
    name: 'Spinach Pack',
    price: 20,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Vegetables',
    stock: 70,
    description: 'Fresh green spinach leaves',
  },
  {
    name: 'Milk 1L',
    price: 50,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Dairy',
    stock: 200,
    description: 'Fresh whole milk, 1 liter',
  },
  {
    name: 'Paneer 200g',
    price: 120,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Dairy',
    stock: 40,
    description: 'Fresh homemade paneer, 200 grams',
  },
  {
    name: 'Carrot kg',
    price: 35,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Vegetables',
    stock: 80,
    description: 'Fresh orange carrots, per kilogram',
  },
  {
    name: 'Orange',
    price: 45,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Fruits',
    stock: 60,
    description: 'Sweet and juicy oranges',
  },
  {
    name: 'Tomato',
    price: 25,
    imageUrl: 'https://via.placeholder.com/150',
    category: 'Vegetables',
    stock: 90,
    description: 'Fresh red tomatoes',
  },
];

const seedDatabase = async (): Promise<void> => {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB - seeding...');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(seedProducts);
    console.log(`Successfully seeded ${seedProducts.length} products`);

    const products = await Product.find({});
    console.log('\nSeeded products:');
    products.forEach((product) => {
      console.log(`- ${product.name} (${product.category}) - ₹${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

