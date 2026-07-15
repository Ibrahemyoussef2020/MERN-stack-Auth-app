import User from "../../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';

const registerService = async ({ firstName, lastName, email, password }, res) => {

    const didEmailUse = await User.findOne({ email });
    if (didEmailUse) return res.status(422).json({ message: "Email already exists" });


    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
        firstName,
        lastName,
        email,
        password: hashedPassword
    });

    try {
        await user.save();
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "internal server error" });
    }

    const accessToken = jwt.sign({
        userInfo: {
            id: user._id,
        }
    }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });

    const refreshToken = jwt.sign({
        userInfo: {
            id: user._id
        }
    }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" })

    res.cookie('jwt', refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'None',
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    const resData = {
        userInfo: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email
        },
        accessToken,
        status: 201,
        message: "User registered successfully"
    }

    res.status(201).json(resData);
}

export default registerService;

