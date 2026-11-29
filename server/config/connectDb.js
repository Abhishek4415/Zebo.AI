import mongoose from "mongoose"

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database Connected Successfully")

    }catch(err){
        console.log(`database error ${err}`)
    }
}

export default connectDB