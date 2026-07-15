import mongoose from 'mongoose';
import dns from 'dns';

// Force Node to use Google and Cloudflare DNS to resolve MongoDB Atlas SRV records
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectToDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
    } catch (err) {
        console.log(err);
        throw err;
    }
};

export default connectToDatabase;  