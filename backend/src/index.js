// const express = require('express');
import express from 'express';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import messageRoutes from './routes/messages.js';

dotenv.config();
const app = express();

process.env.PORT = process.env.PORT || 3000;

app.use("/api/auth",authRoutes);
app.use("/api/messages",messageRoutes); 

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});