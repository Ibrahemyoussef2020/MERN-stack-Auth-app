import dotenv from "dotenv";
import express from "express";
import connectToDatabase from "./lib/db/index.js";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import corsOptions from "./config/cors.js";
import cors from "cors";
import { pages, auth, users } from "./routes/index.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
app.use(cors(corsOptions));


app.use(cookieParser());
app.use(express.json());


// Routes
app.use("/", pages);
app.use("/auth", auth);
app.use('/users', users)

// styles



app.use("/", express.static(path.join(__dirname, "public")));

app.use((req, res) => {
    if (req.accepts('html')) {
        res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
    } else if (req.accepts('json')) {
        res.status(404).json({ message: "Page Not Found", status: 404 });
    } else {
        res.status(404).type('text').send("Page Not Found");
    }
});










(async () => {
    await connectToDatabase();
})();


mongoose.connection.once("open", () => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
});

mongoose.connection.on("error", (err) => {
    console.log(err);
});


export default app





