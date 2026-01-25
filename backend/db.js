import mongoose from 'mongoose';

export const connectDB = async () => {
    try{ //connection to db
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected successfully to  ${process.env.DB_NAME}`);
    }catch(error){
        console.error(`Error connecting to MongoDB: ${error.message}`); // catches db connection error
        process.exit(1);  
    }
}

