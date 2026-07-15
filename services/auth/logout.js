const logout = (req, res) => {

    if (!req.cookies?.jwt) return res.status(403).json({ message: 'no content' })

    try {
        res.clearCookie('jwt', {
            secure: !false,
            sameSite: 'None',
            httpOnly: true,
        });
        return res.status(200).json({ message: 'logout successful' });

    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', error: error.message, stack: error.stack });
    }
}

export default logout