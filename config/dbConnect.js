import mongoose from "mongoose";
export default function dbConnect(DB_URL){
      
    try{
        const con=mongoose.connect(DB_URL);
        console.log("DB Connection is successfull...");
    }
    catch(err){
        console.log("db Connection is failed...");
    }
    

    
}