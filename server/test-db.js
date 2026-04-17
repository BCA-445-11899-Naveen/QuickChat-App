import mongoose from "mongoose";
import "dotenv/config";

async function testConnection() {
    console.log("Testing MongoDB connection...");
    console.log("URI:", process.env.MONGODB_URI);
    
    try {
        // Set up event listeners
        mongoose.connection.on('connected', () => {
            console.log('✓ Database Connected Successfully!');
        });
        
        mongoose.connection.on('error', (err) => {
            console.error('✗ Database Connection Error:', err.message);
        });
        
        mongoose.connection.on('disconnected', () => {
            console.log('Database Disconnected');
        });

        // Try to connect with timeout
        console.log("Attempting connection...");
        await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`, {
            connectTimeoutMS: 30000,
            serverSelectionTimeoutMS: 30000,
            socketTimeoutMS: 45000,
        });

        console.log("✓ Connection successful!");
        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error("\n✗ CONNECTION FAILED");
        console.error("Error:", error.message);
        console.error("\nTroubleshooting steps:");
        console.error("1. Verify your IP is whitelisted in MongoDB Atlas");
        console.error("   Go to: Network Access > IP Whitelist");
        console.error("2. Check if the cluster is running");
        console.error("3. Verify credentials are correct");
        console.error("4. Check internet connection");
        console.error("5. Try with a different network/VPN");
        process.exit(1);
    }
}

testConnection();
