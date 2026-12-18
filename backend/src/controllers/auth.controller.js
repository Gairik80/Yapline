import User from '../models/User.js';
import bcrypt from 'bcryptjs';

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
            generateToken(savedUser._id, res); // Call the generateToken function to create a JWT and set it as a cookie

            res.status(201).json({ 
                _id:newUser.id, 
                username:newUser.username, 
                email:newUser.email 
            });
        }else {
            res.status(400).json({ message: "Invalid user data" });
        }
   
    }catch (error) {
        console.error("Error during signup:", error.message);
        res.status(500).json({ message: "Server error" });
    }
}