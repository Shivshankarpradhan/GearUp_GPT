import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from "./config/db.js";
import resumeRoutes from './routes/resume.js'
import authRoutes from './routes/authRoutes.js';
import translateRoute from "./routes/translate.js";


const app= express();


app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/resume', resumeRoutes);
app.use('/api/auth', authRoutes);

app.use("/api/translate/resume", translateRoute);



const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));