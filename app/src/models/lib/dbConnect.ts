import mongoose from "mongoose";


type ConnectionObject = {
    isConnect?: number 
}

const connection: ConnectionObject ={}

async function bdConnect(): Promise<void> {
    if (connection.isConnected) {
        console.log("Already connected to database");
        return 
    }

    try {
        const db = await mongoose.connect(process.env.MONGODB_URI || '', {})

        connection.isConnected = db.connections[0].readyState

        console.log("DB onnection Successfully");
        
    } catch (error) {

        console.log("Databse vonnection failed", error);

        process.exit(1)
    }
}

export default dbConnect;