import express from 'express';
import "dotenv/config";
import { connectDB } from './lib/db.js';
import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';
import chatRoutes from './routes/chat.route.js';
import cookieParser from 'cookie-parser';
import cors from 'cors'

const app = express();
const PORT = process.env.PORT || 5001;

// ✅ Use body parser first
app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = ["http://localhost:5173"];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());


// ✅ Add routes after middleware
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use('/api/chat', chatRoutes);


const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`✅ Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to connect to database", error);
        process.exit(1); // Stop the app if DB fails
    }
};

startServer();
