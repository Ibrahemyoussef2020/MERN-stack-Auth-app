import app from "../server.js";


const allowdList = [process.env.FRONTEND_URL];


const corsOptions = {
    origin: (origin, callback) => {
        if (allowdList.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },
    credentials: true,
    optionsSuccessStatus: 200,
}



export default corsOptions
