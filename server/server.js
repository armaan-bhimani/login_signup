import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import databaseConnect from './config/mongodb.js';
import dotenv from 'dotenv';
import authRouter from './Routes/authRoutes.js';
import userRouter from './Routes/userRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

await databaseConnect();

const allowedOrigins = ['http://localhost:5173']


app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true,
}));



app.get('/', (req, res) => res.send('Hello World!'));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(port, () => console.log(`Server running on port ${port}`));