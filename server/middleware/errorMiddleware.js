const errorHandler = (err, req, res, next)=>{
    const statusCode = res.statusCode === 2000 ? 500 : res.statusCode;
    res.status(statusCode).json({
        success: false,
        message: err.message,
        stack: process.env.NODE_ENV === "production"? null: err.stack
    });
};

module.exports = {errorHandler};