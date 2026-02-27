import "reflect-metadata";
import express, { Request, Response } from 'express';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import driveRoutes from './routes/driveRoutes.js';

import dotenv from 'dotenv';
import { AppDataSource } from "./config/data-source.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(cors({credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
origin:"*"
}));
app.use(express.json());



app.use('/api/auth', authRoutes);
app.use('/api/drive', driveRoutes);

app.get('/', (req, res) => {
  res.send('DMS Backend API is running...');
});

AppDataSource.initialize().then(()=>{
  console.log("Data Source has been initialized!");
  
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}).catch((err) => {
    console.error(" Error during Data Source initialization:", err);
    process.exit(1); 
  });