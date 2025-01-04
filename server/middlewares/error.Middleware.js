const errorMiddleware = (error, req, res, next) => {
    res.status(req.statusCode || 500).json({
        success: false,
        message: req.message || "Something went wrong",
        stack: process.env.NODE_ENV === 'production' ? null : error.stack
    });
}

export default errorMiddleware;