// const express = require('express');
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import cors from 'cors';

import authRoutes from './routes/auth.js';
import messageRoutes from './routes/messages.js';
import { connectDB } from './lib/db.js';
import { ENV } from './lib/env.js';
import { app, server } from "./lib/socket.js"

// dotenv.config();
// const app = express();

const __dirname = path.resolve();

const PORT = ENV.PORT || 3000;

app.use(express.json({ limit: "5mb"})); // req.body parser middleware to parse incoming JSON requests
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }));
app.use(cookieParser());

app.use("/api/auth",authRoutes);
app.use("/api/messages",messageRoutes); 

//make ready for deployment
if(ENV.NODE_ENV === "production"){
  app.use(express.static(path.join(__dirname,"../frontend/dist")));

  app.get("*",(_,res)=>{
    res.sendFile(path.join(__dirname,"../frontend/dist/index.html"));
  });
}

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB(); // Connect to the database when the server starts
});