import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    profilePicture:{
        type:String,
        default:"https://res.cloudinary.com/dxqjzv8kq/image/upload/v1696940919/default-profile-picture-300x300-1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_c0f7e3.jpg"
    }
}, {timestamps:true} // createdAt and updatedAt fields will be automatically added to the schema
);

const User = mongoose.model('User', userSchema);

export default User;