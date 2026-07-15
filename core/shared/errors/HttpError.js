class HttpError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
        this.statusCode = status; 
        this.name = 'HttpError';
    }
}

export default HttpError;
