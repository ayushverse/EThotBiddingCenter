import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Server will start after DB gets connected
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) { //catching if there is any db connection error
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

void startServer(); //Promise<Void>
