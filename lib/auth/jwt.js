import jwt from "jsonwebtoken";
import User from '../../models/User.js';
import { HttpError } from "../../core/shared/errors/index.js";
import { getUserFromDecoded } from "./user.js";

export const createAccessToken = (payload) => {
    const accessToken = jwt.sign(
        payload,
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" },
    )

    return accessToken
}

export const createRefreshTokens = (payload) => {
    const refreshToken = jwt.sign(
        payload,
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" }
    )
    return refreshToken
}


export const generateAccessTokenForUser = (user) => {
    return createAccessToken({ userInfo: { id: user._id } });
};


export const refreshTokenCallback = (user) => {
    return generateAccessTokenForUser(user);
};