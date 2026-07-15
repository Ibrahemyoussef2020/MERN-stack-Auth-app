import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import { refreshTokenCallback } from '../../lib/auth/jwt.js';
import { getUserFromDecoded } from '../../lib/index.js';
import { HttpError } from "../../core/shared/errors/index.js";

const verifyAsync = promisify(jwt.verify);

const refreshToken = async (req, res) => {
  if (!req?.cookies?.jwt) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = await verifyAsync(req.cookies.jwt, process.env.REFRESH_TOKEN_SECRET);
    const user = await getUserFromDecoded(decoded);
    if (!user) return res.status(401).json({ message: "Unauthorized" });
    const accessToken = refreshTokenCallback(user);

    const userObj = user.toObject();
    delete userObj.password;
    
    const responsePayload = { user: userObj, accessToken };
    console.log("Sending response to client:", { ...responsePayload, user: userObj._id }); // logging without full user object to avoid terminal spam
    return res.status(200).json(responsePayload);
  } catch (err) {
    if (err instanceof HttpError) {
      return res.status(err.statusCode).json({ message: err.message });
    }
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return res.status(403).json({ message: "Forbidden" });
    }
    return res.status(500).json({ message: "Internal Server Error", error: err.message, stack: err.stack });
  }
};

export default refreshToken;