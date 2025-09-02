import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import habitRoutes from './routes/habits';
import healthRoutes from './routes/health';
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/habits', habitRoutes);


app.use(healthRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});