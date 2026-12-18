import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    }
    },
    {timestamps:true} // createdAt and updatedAt fields will be automatically added to the schema
);

const User = mongoose.model('User', userSchema);

export default User;