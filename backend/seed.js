import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/mongodb.js';
import productModel from './models/productModel.js';
import { products } from './seedData.js';

const seedDatabase = async () => {
    try {
        console.log("Connecting to database...");
        await connectDB();
        
        console.log("Clearing existing products...");
        await productModel.deleteMany({});
        
        console.log(`Inserting ${products.length} products...`);
        
        // Ensure all required fields exist
        const validatedProducts = products.map(item => ({
            _id: item._id,
            name: item.name,
            description: item.description,
            price: Number(item.price),
            image: item.image,
            category: item.category,
            subCategory: item.subCategory,
            sizes: item.sizes,
            bestseller: !!item.bestseller,
            date: item.date || Date.now()
        }));

        const result = await productModel.insertMany(validatedProducts);
        console.log(`Successfully seeded ${result.length} products!`);
        
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
}

seedDatabase();
