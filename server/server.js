import app from './app.js';
import { config } from 'dotenv';
import connectToDB from './config/dbConnection.js';
config();

const PORT = process.env.PORT || 8080;

app.listen(PORT, async () => {
    await connectToDB();
    console.log(`App is running at http:localhost:${PORT}`);
});

