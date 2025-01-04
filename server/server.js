import app from './app.js';
import { config } from 'dotenv';
import connectToDB from './config/dbConnection.js';
import cloudinary from 'cloudinary';
import process from 'process';

config();

cloudinary.v2.config({
    cloud_name : process.env.CLOUDINARY_CLOUD_NAME,
    api_key : process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
})

const PORT = process.env.PORT || 8080;
app.listen(PORT, async () => {
    await connectToDB();
    console.log(`App is running at http:localhost:${PORT}`);
});

