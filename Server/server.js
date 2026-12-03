import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import cors from "cors";


const app = express();
app.use(express.json());
app.use(cors());
dotenv.config();

const port = process.env.PORT || 5000;
connectDB();


app.use("/api/recipes",recipeRoutes);






app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});



