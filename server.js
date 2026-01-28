import dotenv from "dotenv"
import express from "express";
import {connectDB} from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("views", "./views");
app.set("view engine", "ejs");

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

app.get("/", async (req, res) => {
    const tasks = await Task.find({ userId: req.user._id }); // after auth middleware
    res.render("index", { tasks, filter: "" });
});


// Define your routes here
import indexRoutes from './routes/indexRoutes.js';
app.use("/", indexRoutes);

app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`)
})