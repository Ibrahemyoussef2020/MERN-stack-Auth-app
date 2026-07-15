import jwt from 'jsonwebtoken';
import { loginService, logoutService, refreshTokenService, registerService } from "../services/index.js";

export const register = async (req, res) => {
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName) return res.status(422).json({ message: " first and last Name are required" });
    if (!email) return res.status(422).json({ message: " Email is required" });
    if (!emailRegex.test(email)) return res.status(422).json({ message: "invalid email address" });
    if (!password) return res.status(422).json({ message: "Password is required" });
    if (password.length < 6) return res.status(422).json({ message: "Password must be at least 6 characters long" });

    await registerService({ firstName, lastName, email, password }, res);
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email) return res.status(422).json({ message: "email is required" });
    if (!password) return res.status(422).json({ message: "password is required" });

    await loginService({ email, password }, res);
}

export const refreshToken = async (req, res) => {

    if (!req?.cookies?.jwt) return res.status(401).json({ message: " Unauthorized" });

    await refreshTokenService(req, res);
}

export const logout = async (req, res) => {
    await logoutService(req, res);
}
