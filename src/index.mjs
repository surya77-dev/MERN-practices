import express from "express";
import Routes from "./routes/routes.mjs"
import dotenv from "dotenv"
import connectDB from "./config/db.mjs"


dotenv.config({ path: "./src/dotenv/.env" });
connectDB();

const app = express();
app.use(express.json());
app.use(Routes);


app.get('/', (req, res) => {
    res.status(200).json
    ({msg : "welcome"})
    
    ;
})


app.listen(process.env.PORT, () => {
    console.log(`The Express App is Running on Port: ${process.env.PORT}`);
})