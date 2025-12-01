import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        require:true,
        type:String,
    },
    password:{
          require:true,
        type:String,
    },
    role:{
         require:true,
        type:String,
        enum:["admin","manager","user"] 
    }
},
{
    timestamps:true,
}
)

const User =mongoose.model("User",userSchema)

export default User;
