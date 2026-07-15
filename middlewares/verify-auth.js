import jwt from 'jsonwebtoken';

const verifyAuth = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')?.[1] || req.headers.Authorization?.split(' ')?.[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        })
    }

    const decoudedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (error, decouded) => {

        if (error) {
            return res.status(403).json({
                success: false,
                message: "Forbidden"
            })
        }

        req.userInfo = decouded.userInfo;
        next();
    });
};


export default verifyAuth