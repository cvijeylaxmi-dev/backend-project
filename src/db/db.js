import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";

const connectDB =async()=>{
    console.log("URI:",process.env.MONGODB_URI);
    try{
       const connectionInstance= await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\n MongoDB connected!! DB HOSt:${connectionInstance.connection.host}`);
    }catch(error){
        console.log("MONGOBD connection error",error);
        process.exit(1);   
    }
}
;
export default connectDB  ;