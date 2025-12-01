import express from "express";

import connectDb from './config/db.js';
import dotenv from "dotenv"
import authRoutes from "../src/routes/routes.js";
import userRoutes from '../src/routes/userRoutes.js';
dotenv.config()
const app = express();
connectDb()
app.use(express.json());

// routes
app.use("/api/auth",authRoutes)
app.use("/api/user",userRoutes)

app.listen(process.env.PORT,()=>{
console.log("server is running",process.env.PORT);
})