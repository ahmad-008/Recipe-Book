import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import cors from "cors";


const app = express();
app.use(express.json());
app.use(cors());
dotenv.config();




app.use("/api/recipes",recipeRoutes);




const port = process.env.PORT || 5000;
connectDB();
if(!process.env.VERCEL){
app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});
}

export default app;




