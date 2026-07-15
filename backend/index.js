import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import router from './routes/employeeRoutes.js';
import employer from './routes/employerRoutes.js';
import yeeRouter from './routes/yeeProfile.js';

dotenv.config();

mongoose.connect('mongodb://localhost/jobportal')
.then(()=>console.log("DB Connected"))
.catch((err)=>console.log(err.message))

const app=express();
app.use(express.json());
app.use(cors());
app.use(router);
app.use(employer)
app.use(yeeRouter)

app.listen(process.env.PORT,()=>console.log(`App is runing on ${process.env.PORT} port`))