import mongoose from "mongoose";

// Function to connect to the mongodb database
export const connectDB = async () =>{
    try {
        mongoose.connection.on('connected', ()=> console.log('Database Connected'));
        mongoose.connection.on('error', (err)=> {
            console.error('Database Connection Error:', err.message);
        });
        
       await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`, {
            connectTimeoutMS: 5000,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 3000,
            retryWrites: false,
        }) 
    } catch (error) {
        console.error('MongoDB Connection Failed:', error.message);
        console.warn('⚠️  Database connection failed. To fix this:');
        console.warn('1. Go to: https://cloud.mongodb.com/v2/');
        console.warn('2. Navigate to Network Access > IP Whitelist');
        console.warn('3. Add your current IP address (or 0.0.0.0/0 for development)');
        console.warn('4. Alternatively, install MongoDB Community Edition locally');
        console.warn('');
        console.warn('Server will continue but database operations will fail.');
        // Don't throw - let server continue
    }
}