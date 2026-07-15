import User from "../../models/User.js";

export const getUserFromDecoded = async (decoded) => {
    const userId = decoded?.userInfo?.id;
    if (!userId) return null;
    return await User.findById(userId).exec();
};