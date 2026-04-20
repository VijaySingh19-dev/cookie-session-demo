import dotenv from "dotenv";
dotenv.config();


import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";

import cookieRoutes from "./routes/cookieRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";


const app = express();
const PORT = process.env.PORT || 3000;




// Middleware
app.use(cookieParser());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

// Routes
app.use("/cookies", cookieRoutes);
app.use("/session", sessionRoutes);

// test route
app.get("/", (req, res) => {
    res.send("Welcome! Use /cookies or /session");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});