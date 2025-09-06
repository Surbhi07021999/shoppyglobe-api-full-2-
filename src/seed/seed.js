import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import Product from '../models/product.model.js';
import User from '../models/user.model.js';
import fs from 'fs';
import path from 'path';
import url from 'url';

dotenv.config();

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const run = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI not set');
  await mongoose.connect(uri);

  try {
    await Product.deleteMany({});
    const productsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.sample.json'), 'utf-8'));
    await Product.insertMany(productsData);
    console.log('Products seeded');

    // Create an admin user
    await User.deleteMany({});
    const admin = new User({
      name: 'Admin User',
      email: 'admin@shoppyglobe.com',
      password: 'Admin@123',
      isAdmin: true
    });
    await admin.save();
    console.log('Admin user created: admin@shoppyglobe.com / Admin@123');
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
  }
};

run();
