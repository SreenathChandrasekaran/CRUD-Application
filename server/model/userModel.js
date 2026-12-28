import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:mongoose.Schema.Types.String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    }
})

export default mongoose.model("Users", userSchema)