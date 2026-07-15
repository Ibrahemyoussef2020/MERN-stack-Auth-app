import User from "../models/User.js";
import express from 'express';

const getAllUsers = async (req, res) => {
    const users = await User.find().select('-password').lean();

    if (!users) {
        return res.status(404).json({ message: "no users found" })
    }

    res.status(200).json(users);
}

export default getAllUsers