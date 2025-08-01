const errorHandler = (err, req, res, next) => {
    console.error('Unhandled error:', err);
    
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
};

const notFoundHandler = (req, res) => {
    res.status(404).json({
        error: 'Route not found',
        message: `Cannot ${req.method} ${req.originalUrl}`
    });
};

module.exports = {
    errorHandler,
    notFoundHandler
}; 