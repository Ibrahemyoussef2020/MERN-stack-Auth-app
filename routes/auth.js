import express from "express";
import path from 'path';
import { fileURLToPath } from "url";
import { login, register, refreshToken, logout } from '../controller/auth.js';

const fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(fileName);

const router = express.Router();

router.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});


router.post("/register", register)
router.post('/login', login)
router.get('/refresh-token', refreshToken)
router.post('/logout', logout)



export default router;