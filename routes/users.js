import getAllUsers from "../controller/users.js";
import express from "express";
import { verifyAuth } from "../middlewares/index.js";

const router = express.Router();

router.get('/', verifyAuth, getAllUsers);

export default router;  