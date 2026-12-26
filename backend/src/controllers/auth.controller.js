import { generateToken } from "../lib/utils.js";
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { ENV } from '../lib/env.js';
import cloudinary from '../lib/cloudinary.js';

// Signup Function to create a new user and generate JWT
export const signup = async (req, res) => {
  const { username, email, password } = req.body;

    try {
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        if (email && !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        const user = await User.findOne({ email });
        if(user) return res.status(400).json({ message: "User already exists" })

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        if (newUser) {
            //generateToken(newUser._id, res); // Call the generateToken function to create a JWT and set it as a cookie
            //await newUser.save();

            //Persist the new user to the database before generating token and sending the response
            const savedUser = await newUser.save();
            generateToken(newUser._id, res); // Call the generateToken function to create a JWT and set it as a cookie

            res.status(201).json({ 
                _id:newUser.id, 
                username:newUser.username, 
                email:newUser.email,
                profilepicture: newUser.profilepicture 
            });
        }else {
            res.status(400).json({ message: "Invalid user data" });
        }
   
    }catch (error) {
        console.error("Error during signup:", error.message);
        res.status(500).json({ message: "Server error" });
    }
}
// Login Function to generate JWT and set it as a cookie
export  const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(400).json({ message: "Invalid credentials" });
        
        generateToken(user._id, res); // Call the generateToken function to create a JWT and set it as a cookie

        res.status(200).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            profilepicture: user.profilepicture 
        });
    } catch (error) {
        console.error("Error during login:", error.message);
        res.status(500).json({ message: "Server error" });
    }

};
// Logout function to clear the JWT cookie
export const logout = (_, res) => {
    res.cookie("jwt", "",{maxAge: 0});
    res.status(200).json({ message: "Logged out successfully" })
};

export const updateProfile = async (req, res) => {
    try {
        const { profilepicture } = req.body;
        if(!profilepicture) return res.status(400).json({ message: "Profile picture is required" });

        const userId = req.user._id;

        const uploadResponse = await cloudinary.uploader.upload(profilepicture);

        const updatedUser = await User.findByIdAndUpdate(
            userId, 
            { profilepicture: uploadResponse.secure_url }, 
            { new: true }
        );

        res.status(200).json({ message: "Profile updated successfully", user: updatedUser });

    }catch (error) {
        console.error("Error updating profile:", error.message);
        res.status(500).json({ message: "Server error" });
    }
}