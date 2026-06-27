import { v2 as cloudinary } from "cloudinary"
import productModel from "../models/productModel.js";
import fs from 'fs';
import path from 'path';

const addProduct = async (req, res) => {
    try {
        console.log("Cloudinary Config:", cloudinary.config());
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

        const image1 = req.files.image1 && req.files.image1[0]
        const image2 = req.files.image2 && req.files.image2[0]
        const image3 = req.files.image3 && req.files.image3[0]
        const image4 = req.files.image4 && req.files.image4[0]
        const images = [image1, image2, image3, image4].filter((item) => item !== undefined);
        let imagesUrl = [];
        try {
            imagesUrl = await Promise.all(
                images.map(async (item) => {
                    let result = await new Promise((resolve, reject) => {
                        cloudinary.uploader.upload_stream(
                            { resource_type: 'image' },
                            (error, result) => {
                                if (error) reject(error);
                                else resolve(result);
                            }
                        ).end(item.buffer); // ✅ use buffer directly, no path needed
                    });
                    return result.secure_url;
                })
            );
        } catch (uploadError) {
            console.warn("Cloudinary upload failed! Likely invalid credentials in .env. Saving files to local uploads folder. Error details:", uploadError.message);
            
            // Ensure uploads directory exists
            const uploadsDir = path.join(process.cwd(), 'uploads');
            if (!fs.existsSync(uploadsDir)) {
                fs.mkdirSync(uploadsDir, { recursive: true });
            }

            // Save each image buffer to the uploads directory
            imagesUrl = images.map((img, index) => {
                const extension = img.mimetype.split('/')[1] || 'png';
                const filename = `${Date.now()}_${index}_${Math.floor(Math.random() * 1000)}.${extension}`;
                const filepath = path.join(uploadsDir, filename);
                fs.writeFileSync(filepath, img.buffer);
                
                // Return dynamic URL pointing to the backend static uploads path
                const baseUrl = `${req.protocol}://${req.get('host')}`;
                return `${baseUrl}/uploads/${filename}`;
            });
        }

        
        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            sizes: JSON.parse(sizes),
            image:imagesUrl,
            date: Date.now()
        }
        console.log(productData);
        const product = new productModel(productData);
        await product.save()

        res.json({success:true,message:"Product added"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})

    }
}

const listProducts = async (req, res) => {
    try{
        const products = await productModel.find({}).sort({ date: -1 });
        res.json({ success: true, products })
    }catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})

    }
}

const removeProduct = async (req, res) => {
    try{
        await productModel.findByIdAndDelete(req.body.id)
        res.json({success:true, message:"Product Removed"})
    }
    catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

const singleProduct = async (req, res) => {
    try{
        const {productId} = req.body
        const product = await productModel.findById(productId)
        res.json({success:true,product})
    }
    catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

export { listProducts, addProduct, removeProduct, singleProduct }