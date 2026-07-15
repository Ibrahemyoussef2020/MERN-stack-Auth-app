import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import User from "../../models/User.js";

const loginService = async ({ email, password }, res) => {

    const foundedUser = await User.findOne({ email }).exec();
    if (!foundedUser) return res.status(401).json({ message: "user is not found" });

    const dosePasswordMatch = await bcrypt.compare(password, foundedUser.password);

    if (!dosePasswordMatch) return res.status(405).json({ message: "cerdintials not match" });


    const accessToken = jwt.sign({
        userInfo: {
            id: foundedUser._id,
            email: foundedUser.email,
            firstName: foundedUser.firstName,
            lastName: foundedUser.lastName
        }
    }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" })


    const refreshToken = jwt.sign({
        userInfo: {
            id: foundedUser._id,
        }
    }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });



    res.cookie("jwt", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'None',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
        userInfo: {
            id: foundedUser._id,
            firstName: foundedUser.firstName,
            lastName: foundedUser.lastName,
            email: foundedUser.email
        },
        accessToken,
        status: 201,
        message: "User logged in successfully"
    })
}


export default loginService;