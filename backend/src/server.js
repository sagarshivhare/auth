import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoute.js";

const app = express();

app.use(express.json());
app.use('/api/auth',authRoutes);

const port = process.env.PORT || 8000;
app.listen(port, ()=>{
    connectDB();
    console.log(`server is listening on port ${port}`);
});
